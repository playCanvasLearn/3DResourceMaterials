var SceneManager = pc.createScript('sceneManager');

SceneManager.attributes.add('sceneRootEntity', {type: 'entity'});
SceneManager.attributes.add('leftButtonEntity', {type: 'entity'});
SceneManager.attributes.add('rightButtonEntity', {type: 'entity'});
SceneManager.attributes.add('loadSceneButtonEntity', {type: 'entity'});
SceneManager.attributes.add('loadSceneTextEntity', {type: 'entity'});
SceneManager.attributes.add('sceneFilenameStrings', {type: 'string', array: true});
SceneManager.attributes.add('sceneUiStrings', {type: 'string', array: true});


// initialize code called once per entity
SceneManager.prototype.initialize = function() {
    var self = this;
    
    // As these two arrays map to each other (one to show the player and the other to be used to load the scene),
    // they must be the same length
    if (this.sceneFilenameStrings.length != this.sceneUiStrings.length) {
        console.error('The sceneFilenameStrings array length and sceneUiStrings array length must match');
        return;
    }
    
    // Store the button and text components as references
    this._leftButton = this.leftButtonEntity.button;
    this._rightButton = this.rightButtonEntity.button;
    this._loadSceneButton = this.loadSceneButtonEntity.button;
    this._loadSceneText = this.loadSceneTextEntity.element;

    // Keep track of which scene is selected and whether we are currently
    // loading a scene so we don't load two at once
    this._selectedSceneIndex = 0;
    this._loadingScene = false;
    
    // Add our callbacks to the button click events to change between the selected scene and
    // to load the scene
    this._leftButton.on('click', function(e) {
        self._changeSelectedScene(-1);
    });
    
    this._rightButton.on('click', function(e) {
        self._changeSelectedScene(1);
    });
    
    this._loadSceneButton.on('click', function(e) {
        self._loadSelectedScene();
    });
    
    this._changeSelectedScene(0);
};


SceneManager.prototype._changeSelectedScene = function (directionOffset) {
    var listLength = this.sceneUiStrings.length;
    
    this._selectedSceneIndex += directionOffset;
    if (this._selectedSceneIndex < 0) {
        this._selectedSceneIndex += listLength;
    }
    
    if (this._selectedSceneIndex >= listLength) {
        this._selectedSceneIndex -= listLength;
    }
    
    this._loadSceneText.text = 'Load ' + this.sceneUiStrings[this._selectedSceneIndex];
};


SceneManager.prototype._loadSelectedScene = function () {
    if (!this._loadingScene) {
        this._loadingScene = true;
        this._loadSceneButton.active = false;
        
        // Remove the current scene that is loaded
        if (this.sceneRootEntity.children.length > 0) {
            // Assume that there is only one entity attached to the sceneRootEntity
            // which would be the loaded scene
            this.sceneRootEntity.children[0].destroy();
        }
    
        var self = this;
        var scene = this.app.scenes.find(this.sceneFilenameStrings[this._selectedSceneIndex]);
        this.app.scenes.loadSceneHierarchy(scene, function (err, loadedSceneRootEntity) {
            if (err) {
                console.error(err);
            } else {
                loadedSceneRootEntity.reparent(self.sceneRootEntity);    
                self._loadingScene = false;
                self._loadSceneButton.active = true;
            }
        });
    }
};

