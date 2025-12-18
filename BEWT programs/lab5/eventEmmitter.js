const EventEmitter = require("events");
            
const emitter = new EventEmitter();

emitter.on("greet", () => {
    console.log("triggered.");
});

emitter.emit("greet");
