// Hot reload script for AI Builder projects
(function() {
    'use strict';
    
    let lastUpdate = Date.now();
    const projectName = window.location.pathname.split('/')[2] || 'default';
    const checkInterval = 2000; // Check every 2 seconds
    
    function checkForUpdates() {
        fetch(`/api/preview/${projectName}/status`)
            .then(response => response.json())
            .then(data => {
                if (data.last_updated > lastUpdate) {
                    console.log('🔄 Hot reload: Changes detected, refreshing...');
                    location.reload();
                }
            })
            .catch(error => {
                console.log('Hot reload check failed:', error);
            });
    }
    
    // Start hot reload
    if (typeof window !== 'undefined') {
        setInterval(checkForUpdates, checkInterval);
        console.log('🔥 Hot reload enabled - checking for updates every', checkInterval, 'ms');
        
        // Add visual indicator
        const indicator = document.createElement('div');
        indicator.innerHTML = '🔄';
        indicator.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: #4CAF50;
            color: white;
            padding: 5px 10px;
            border-radius: 3px;
            font-size: 12px;
            z-index: 9999;
            opacity: 0.8;
        `;
        document.body.appendChild(indicator);
    }
})();