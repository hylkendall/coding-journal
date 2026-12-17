const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};


function runSequence(config, cycles) {
    if (config.phases.length === 0) {
        console.log("No phases found");
        return;
    }
    if (config.fault) {
        console.log("Faulted phase!");
        return;
    }
    let n = 0;
    while (n < cycles) {
        for (const phase of config.phases) {
            if (phase.duration <= 0) {
                console.log("Invalid phase detected");
                continue;
            }
            console.log(`Switching to ${phase.color} for ${phase.duration} s`);
        }
        n++;
    }
}

runSequence(config1, 1);
runSequence(config1, 2);
runSequence(config2, 1);
runSequence(config3, 2);
runSequence(config4, 5);

function generateTimeline(config, cycles) {
    let n = 0;
    let result = [];
    let total = 0;
    while (n < cycles) {
        for (const phase of config.phases) {
            total += phase.duration;
            result.push(total); 
        }
        n++;
    }
    return result;
}

console.log(generateTimeline(config1, 2));