class InputManager {
    constructor() {
        this.keys = {};
        this.mobileControls = {
            p1: { left: false, right: false, attack: false, defend: false },
            p2: { left: false, right: false, attack: false, defend: false }
        };
        this.init();
    }

    init() {
        window.addEventListener('keydown', (e) => this.handleKeyDown(e));
        window.addEventListener('keyup', (e) => this.handleKeyUp(e));
        this.initMobileControls();
    }

    handleKeyDown(e) {
        this.keys[e.code] = true;
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
            e.preventDefault();
        }
    }

    handleKeyUp(e) {
        this.keys[e.code] = false;
    }

    initMobileControls() {
        const buttons = document.querySelectorAll('.control-btn');
        buttons.forEach(btn => {
            const action = btn.dataset.action;
            
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.setMobileControl(action, true);
            });
            
            btn.addEventListener('touchend', (e) => {
                e.preventDefault();
                this.setMobileControl(action, false);
            });
            
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.setMobileControl(action, true);
            });
            
            btn.addEventListener('mouseup', (e) => {
                e.preventDefault();
                this.setMobileControl(action, false);
            });
            
            btn.addEventListener('mouseleave', (e) => {
                e.preventDefault();
                this.setMobileControl(action, false);
            });
        });
    }

    setMobileControl(action, pressed) {
        const [player, control] = action.split('-');
        if (player === 'p1') {
            this.mobileControls.p1[control] = pressed;
        } else if (player === 'p2') {
            this.mobileControls.p2[control] = pressed;
        }
    }

    getPlayer1Controls() {
        return {
            left: this.keys['KeyA'] || this.mobileControls.p1.left,
            right: this.keys['KeyD'] || this.mobileControls.p1.right,
            attack: this.keys['KeyW'] || this.mobileControls.p1.attack,
            defend: this.keys['KeyS'] || this.mobileControls.p1.defend
        };
    }

    getPlayer2Controls() {
        return {
            left: this.keys['ArrowLeft'] || this.mobileControls.p2.left,
            right: this.keys['ArrowRight'] || this.mobileControls.p2.right,
            attack: this.keys['ArrowUp'] || this.mobileControls.p2.attack,
            defend: this.keys['ArrowDown'] || this.mobileControls.p2.defend
        };
    }

    isKeyPressed(code) {
        return this.keys[code] === true;
    }
}
