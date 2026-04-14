class Router {
    constructor() {
        this.routes = {};
        this.containerId = 'router-view';
        
        // Listen to hash changes
        window.addEventListener('hashchange', () => this.loadRoute());
    }

    addRoute(path, ViewClass) {
        this.routes[path] = ViewClass;
    }

    async loadRoute() {
        // Default to public root if no hash
        let path = window.location.hash.slice(1) || '/';
        
        // Match route
        let ViewClass = this.routes[path];

        // Fallback to '/' if route not found
        if (!ViewClass) {
            path = '/';
            ViewClass = this.routes['/'];
        }

        // Initialize and render view
        if (ViewClass) {
            const view = new ViewClass(this.containerId);
            await view.render();
        }
    }
}

window.Router = Router;
