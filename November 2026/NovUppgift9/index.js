let processList = [];
let runningID = 0;

class Process
{
    constructor()
    {
        this.id = runningID++;
        this.workLoad = 100; // this.getRandomInt(1000)+100;
        this.name = this.chooseRandomProcess();
        this.priority = this.getRandomInt(4) + 1;
        this.status = "fucked";
    }
    
    getRandomInt(max)
    {
        return Math.floor(Math.random() * max);
    }

    chooseRandomProcess()
    {
    const processNames = [
    "kernel_task", "init_daemon", "net_listener", 
    "disk_flusher", "audio_mixer", "render_worker", 
    "cache_cleaner", "log_rotator", "sched_tick", 
    "mem_compactor", "usb_poller", "gpu_dispatch", 
    "file_indexer", "cron_runner", "ssh_handler", 
    "db_sync", "thumb_builder", "power_monitor", 
    "input_router", "dns_resolver", "backup_agent", 
    "update_checker", "print_spooler", "clipboard_svc", 
    "wifi_scanner", "compositor", "crash_reporter", 
    "session_mgr", "task_scheduler", "event_pump", 
    "tls_negotiator", "video_decoder", "swap_manager", 
    "bluetooth_svc", "idle_worker", "totally_homework"
    ];

    let chosenOne = this.getRandomInt(processNames.length);

    return processNames[chosenOne];
    }

    fillProcesses(processLimit)
    {
        for (let index = 0; index <= processLimit-1; index++) {
            let np = new Process();
            processList.push(np);
        }
    }
}
let a = new Process();
    a.fillProcesses(100);

function lifo()
{
    console.log("1", a[1].workLoad);
    let rng;
    let a[1];

    // while (a.workLoad > 0)
    // {
    //     rng = a.getRandomInt(100)
    //     console.log("3", rng);
    //     console.log("2", a.workLoad);
    // }
    // const item = processList.pop();
    console.log("3", processList.length);
}

function fifo()
{
    console.log(processList[0]);
    console.log(processList[1]);
    const item = processList.shift();
    console.log(processList[0]);
}

function balanced()
{

}


// fillProcesses(100);

lifo();

// console.log(processList);