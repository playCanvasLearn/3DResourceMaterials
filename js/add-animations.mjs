import { Script, Asset } from 'playcanvas';

/** @interface */
class AnimationAsset {

    /**
     * @title State Name
     * @type {string}
     */
    stateName;

    /**
     * @title Asset
     * @type {Asset}
     * @resource animation
     */
    asset;
}

/**
 * AddAnimations dynamically assigns animations to an entity's animation component.
 */
export class AddAnimations extends Script {
    /**
     * List of animations to assign.
     * 
     * @attribute
     * @title Animation Assets
     * @type {AnimationAsset[]}
     */
    animationAssets = [];

    initialize() {
        // Assign animations to states dynamically
        this.animationAssets.forEach(({ stateName, asset }) => {
            if (asset?.resource) {
                this.entity.anim.assignAnimation(stateName, asset.resource);
            }
        });
    }
}