import { Script, KEY_1, KEY_2, KEY_3 } from 'playcanvas';

/**
 * AnimationController handles keyboard input to transition between animations.
 */
export class AnimationController extends Script {
    update(dt) {
        if (this.app.keyboard.wasPressed(KEY_1)) {
            this.entity.anim.baseLayer.transition('Idle', 0.2);
        }

        if (this.app.keyboard.wasPressed(KEY_2)) {
            this.entity.anim.baseLayer.transition('Run', 0.2);
        }

        if (this.app.keyboard.wasPressed(KEY_3)) {
            this.entity.anim.baseLayer.transition('Jump', 0.2);
        }
    }
}