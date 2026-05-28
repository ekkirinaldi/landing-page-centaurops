/*
 * Manual-apply fallback for the UDP forwarder.
 *
 * If `git apply firmware/patches/01-udp-forwarder.patch` fails, open
 *   firmware/ESP32-CSI-Tool/active_sta/main/main.c
 * and paste the blocks below in the indicated locations. Then run
 *   scripts/flash-rx.sh
 * which will substitute __SPACE_READER_MAC_IP__ and __SPACE_READER_NODE_ID__
 * with real values via sed.
 *
 * ─────────────────────────────────────────────────────────────────────
 * BLOCK 1 — near the top with the other #includes:
 * ─────────────────────────────────────────────────────────────────────
 */

#include "lwip/sockets.h"
#include "lwip/netdb.h"

/*
 * ─────────────────────────────────────────────────────────────────────
 * BLOCK 2 — file scope, after the existing #includes / before app_main:
 * ─────────────────────────────────────────────────────────────────────
 */

#define SPACE_READER_MAC_IP   "__SPACE_READER_MAC_IP__"
#define SPACE_READER_NODE_ID  "__SPACE_READER_NODE_ID__"
#define SPACE_READER_UDP_PORT 5566

static int sr_udp_sock = -1;
static struct sockaddr_in sr_dest_addr;

static void sr_udp_init(void) {
    sr_udp_sock = socket(AF_INET, SOCK_DGRAM, IPPROTO_IP);
    if (sr_udp_sock < 0) return;
    sr_dest_addr.sin_family = AF_INET;
    sr_dest_addr.sin_port = htons(SPACE_READER_UDP_PORT);
    sr_dest_addr.sin_addr.s_addr = inet_addr(SPACE_READER_MAC_IP);
}

static void sr_udp_send(const char *line) {
    if (sr_udp_sock < 0) return;
    char buf[2048];
    int n = snprintf(buf, sizeof(buf), "node_id=%s,%s", SPACE_READER_NODE_ID, line);
    if (n <= 0) return;
    sendto(sr_udp_sock, buf, n, 0,
           (struct sockaddr *)&sr_dest_addr, sizeof(sr_dest_addr));
}

/*
 * ─────────────────────────────────────────────────────────────────────
 * BLOCK 3 — inside app_main(), after wifi_init_sta() (or wherever the
 * WiFi station has finished connecting). Add:
 * ─────────────────────────────────────────────────────────────────────
 *
 *     sr_udp_init();
 *
 * ─────────────────────────────────────────────────────────────────────
 * BLOCK 4 — inside the CSI callback (commonly named wifi_csi_cb or
 * rx_csi_recv_cb in ESP32-CSI-Tool). After the existing printf/ESP_LOGI
 * that emits the formatted "CSI_DATA,..." line, append:
 * ─────────────────────────────────────────────────────────────────────
 *
 *     // Reuse the same formatted string sent to serial. ESP32-CSI-Tool
 *     // uses a local buffer name like `csi_line` or formats inline —
 *     // pass whatever buffer holds the just-printed line, terminated
 *     // by a newline.
 *     sr_udp_send(csi_line_buffer);
 *
 *     If the existing code does not buffer the line (i.e. it calls
 *     printf("CSI_DATA,%d,%d,...", ...) directly), wrap it: build the
 *     line into a local char buf[2048], printf that buf, then call
 *     sr_udp_send(buf).
 */
