import { Control, defineModule } from "@rpgjs/common";
import { RpgPlayer, type RpgServer } from "@rpgjs/server";
import { getHVector } from "../arelogic/heuristic.engine";
import { handlePlayerAction } from "../arelogic/playerActions";

function pushHud(player: RpgPlayer) {
  const map = player.getCurrentMap();
  if (!map) return;
  map.broadcast("arelogic:hud", { H: getHVector() });
}

export default defineModule<RpgServer>({
  player: {
    onConnected(player: RpgPlayer) {
      pushHud(player);
    },
    onJoinMap(player: RpgPlayer) {
      pushHud(player);
    },
    onInput(player: RpgPlayer, data: { action?: string }) {
      const a = data?.action;
      if (a === Control.Action || a === Control.Attack) {
        if (handlePlayerAction({ type: "combat", playerId: player.id })) {
          pushHud(player);
        }
      }
    },
  },
});
