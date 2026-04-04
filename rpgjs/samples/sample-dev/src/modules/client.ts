import {
  inject,
  RpgClient,
  RpgClientEngine,
  WebSocketToken,
  type AbstractWebsocket,
} from "@rpgjs/client";
import { defineModule } from "@rpgjs/common";

export default defineModule<RpgClient>({
  engine: {
    async onStart(_engine: RpgClientEngine<any>) {
      const socket = inject<AbstractWebsocket>(WebSocketToken);
      socket.on("arelogic:hud", (payload: { H?: number[] }) => {
        if (payload?.H && Array.isArray(payload.H)) {
          (window as unknown as { __ARELOGIC_H__?: number[] }).__ARELOGIC_H__ = payload.H;
        }
      });
    },
  },
});
