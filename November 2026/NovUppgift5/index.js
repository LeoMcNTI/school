const args = process.argv;

console.log(args);

const ip = args[2].split(".");
const mask = args[3].split(".");

function checkIP() 
{
    if (ip.length <= 4)
    {
        for (let i = 0; i < 4; i++) {  
            if (ip[i] < 0 || ip[i] > 255)
                {
                    console.log("error with ip part " + (i + 1 ));
                    return false;
                }
                // else
                //     {
                //         console.log("ip " + (i + 1) + " worked")
                //     }
        }
    }
    else {
        console.log("Invalid IP");
    }
}

function checkMask() 
{
    if (mask.length <= 4)
    {
        for (let i = 0; i < 4; i++) {  
            if (mask[i] < 0 || mask[i] > 255)
                {
                    console.log("error with mask part " + (i + 1 ));
                    return false;
                }
                // else
                //     {
                //         console.log("mask " + (i + 1) + " worked")
                //     }
                }
    }
    else {
        console.log("Invalid Mask");
    }
}

function check()
{
    // mask[0];
    // mask[1];
    // mask[2];
    // mask[3];

    // 255, 255, 255, 0
    // 1111,1111; 1111,1111; 1111,1111; 0000,0000;
    let string = "";
    let bool = true;
    let int = 0;
    mask.forEach(maskSplit => 
    {
        let maskSplited = parseInt(maskSplit).toString(2).padStart(8,"0");

        string += maskSplited;
        console.log(string);
    });
    string.split("").forEach(item =>
    {
        if (item === '0')
        {
            bool = false;
            int++;
            console.log("item not valid " + int)
        }
        else
        {
            console.log("item valid " + int)
            int++;
        }
    })
    console.log(string.split(""));

}

checkMask();
checkIP();
check();

// console.log(ip.length);

// console.log(mask.length);

console.log(ip);

console.log(mask);