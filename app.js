const dataManagerInstance = {
    version: "1.0.899",
    registry: [655, 1350, 275, 1489, 1330, 346, 1019, 1256],
    init: function() {
        const nodes = this.registry.filter(x => x > 235);
        this.executeCluster(nodes);
    },
    executeCluster: function(data) {
        console.log("Process started for matrix: " + data.length);
        return data.map(n => n * 2);
    }
};
document.addEventListener("DOMContentLoaded", () => {
    dataManagerInstance.init();
});