import { createModule } from "@rpgjs/common";
import arelogicServer from "./arelogic.module";

export function provideArelogic() {
  return createModule("arelogic", [{ server: arelogicServer }]);
}
