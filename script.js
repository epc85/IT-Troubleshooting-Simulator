const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function 
    () {
   document.getElementById("ticket").style.display = "block"
   startBtn.style.display = "none";
});

const diagnosticResult = document.getElementById("diagnosticResult");

document.getElementById("networkBtn").addEventListener("click", function 
    (){
        diagnosticResult.textContent = "Network Status: Wi-Fi is turned off.";
        document.getElementById("repairOptions").style.display = "block";
    })

    document.getElementById("routerBtn").addEventListener("click", function 
    (){
        diagnosticResult.textContent = "Router Status: Working normally. Other devices are connected.";
        document.getElementById("repairOptions").style.display = "block";
    })

    document.getElementById("driverBtn").addEventListener("click", function 
    (){
        diagnosticResult.textContent = "Network Driver: Installed and working correctly.";
        document.getElementById("repairOptions").style.display = "block";
    })

    const repairResult = document.getElementById("repairResult");

    document.getElementById("wifiFix").addEventListener("click", function 
        () {
            repairResult.textContent = "SUCCESS! Wi-Fi has been enabled. The computer is now connected to the internet. Ticket 001 is resolved!";
           
            repairResult.className = "success";

            document.getElementById("nextTicketBtn").style.display = "inline-block";
        });

        

        document.getElementById("routerFix").addEventListener("click", function 
        () {
            repairResult.textContent = "Not quite! Other devices are connected, so the router is probably not the problem. Try another repair.";

           repairResult.className = "error";
           document.getElementById("nextTicketBtn").style.display = "none";
        });
       

        


        document.getElementById("driverFix").addEventListener("click", function 
        () {
            repairResult.textContent = "Not quite! The network driver is working correctly. Try another repair.";
            repairResult.className = "error";
            document.getElementById("nextTicketBtn").style.display = "none";
        });
        

        document.getElementById("nextTicketBtn").addEventListener("click", function ()

        {
        document.getElementById("ticket").style.display = "none";

        document.getElementById("ticket2").style.display = "block";

        })
        
        const diagnosticResult2 = document.getElementById("diagnosticResult2");

       document.getElementById("cableBtn").addEventListener("click", function 
       (){
       diagnosticResult2.textContent = "Power Cable: The cable is loose and not fully plugged into the computer.";
       document.getElementById("repairOptions2").style.display = "block";
       })

       document.getElementById("outletBtn").addEventListener("click", function 
      (){
       diagnosticResult2.textContent = "Wall Outlet: Working Correctly.";
       document.getElementById("repairOptions2").style.display = "block";
      })

       document.getElementById("powerBtn").addEventListener("click", function 
      (){
       diagnosticResult2.textContent = "Power Supply: Working Correctly";
       document.getElementById("repairOptions2").style.display = "block";
      })

       const repairResult2 = document.getElementById("repairResult2");

       document.getElementById("cableFix").addEventListener("click", function 
        () {
            document.getElementById("repairResult2").textContent = "SUCCESS! The power cable has been securely reconnected. The computer now turns on. Support ticket 002 is resolved!.";

            repairResult2.className = "success";

             document.getElementById("nextTicketBtn2").style.display = "inline-block";
        });

       

        document.getElementById("outletFix").addEventListener("click", function 
        () {
            document.getElementById("repairResult2").textContent = "Not quite! The wall outlet is working correctly. Try another repair.";

            repairResult2.className = "error";
            document.getElementById("nextTicketBtn2").style.display = "none";
        });

        document.getElementById("powerFix").addEventListener("click", function 
        () {
            document.getElementById("repairResult2").textContent = "Not quite! The power supply is working correctly. Try another repair.";

            repairResult2.className = "error";
            document.getElementById("nextTicketBtn2").style.display = "none";
        });
        

        const diagnosticResult3 = document.getElementById("diagnosticResult3");

        document.getElementById("taskBtn").addEventListener("click", function () {
            diagnosticResult3.textContent = " Task Manager: CPU usage is at 95%. Too many programs are running.";
            document.getElementById("repairOptions3").style.display = "block";
        });

        document.getElementById("storageBtn").addEventListener("click", function (){
           diagnosticResult3.textContent = "Storage: The hard drive is only 45% full. Plenty of free space is available.";
           document.getElementById("repairOptions3").style.display = "block";
        });

        document.getElementById("startupBtn").addEventListener("click", function () {
           diagnosticResult3.textContent = "Startup Programs: Only essential programs are launching when Windows starts.";
           document.getElementById("repairOptions3").style.display = "block";
        });

        document.getElementById("nextTicketBtn2").addEventListener("click", function () {
            document.getElementById("ticket2").style.display = "none";

            document.getElementById("ticket3").style.display = "block";
        });

        const repairResult3 = document.getElementById("repairResult3");

        document.getElementById("taskFix").addEventListener("click", function () {
            repairResult3.textContent = "SUCCESS! Unnecessary programs have been closed. The computer is running faster!";

             repairResult3.className = "success";
        document.getElementById("nextTicketBtn3").style.display = "inline-block";
      
        });

        document.getElementById("storageFix").addEventListener("click", function () {
            repairResult3.textContent = "There is already plenty of storage space available. Try another repair.";
            repairResult3.className = "error";
            document.getElementById("nextTicketBtn3").style.display = "none";
        });

        document.getElementById("startupFix").addEventListener("click", function () {
            repairResult3.textContent = "Startup programs are working normally. Try another repair.";
            repairResult3.className = "error";
            document.getElementById("nextTicketBtn3").style.display = "none";
        });

        document.getElementById("nextTicketBtn3").addEventListener("click", function () {
            document.getElementById("ticket3").style.display = "none";
            document.getElementById("ticket4").style.display = "block";
        });

        const diagnosticResult4 = document.getElementById("diagnosticResult4");
        document.getElementById("printerConnectionBtn").addEventListener("click", function () {
            diagnosticResult4.textContent = "Printer Connection: The printer is connected properly";
            document.getElementById("repairOptions4").style.display = "block";
       
        });

        document.getElementById("printQueueBtn").addEventListener("click", function () {
            diagnosticResult4.textContent = "Print Queue: Several documents are stuck in the printer queue.";
            document.getElementById("repairOptions4").style.display = "block";
        });

        document.getElementById("printerDriverBtn").addEventListener("click", function () {
            diagnosticResult4.textContent = "Printer Driver: The driver is installed and working correctly.";
            document.getElementById("repairOptions4").style.display = "block";
        });

        const repairResult4 = document.getElementById("repairResult4");

        document.getElementById("printerConnectionFix").addEventListener("click", function () {
            repairResult4.textContent = "The printer is connected, but documents are still stuck in the print queue. Try another repair.";
            repairResult4.className = "error";
            document.getElementById("nextTicketBtn4").style.display = "none";
        });    

        document.getElementById("printQueueFix").addEventListener("click", function () {
            repairResult4.textContent = "SUCCESS! The print queue has been cleared. The printer is now printing normally!";
            repairResult4.className = "success";

            document.getElementById("nextTicketBtn4").style.display = "inline-block";
        });

        document.getElementById("printerDriverFix").addEventListener("click", function () {
            repairResult4.textContent = "The printer driver has been reinstalled, but the printer is still not printing. Try another repair";
            repairResult4.className = "error";
            document.getElementById("nextTicketBtn4").style.display = "none";
        });

        document.getElementById("nextTicketBtn4").addEventListener("click", function () {
            document.getElementById("ticket4").style.display = "none";

            document.getElementById("ticket5").style.display = "block";
        });

         const diagnosticResult5 = document.getElementById("diagnosticResult5");

        document.getElementById("monitorPowerBtn").addEventListener("click", function () {
            diagnosticResult5.textContent = "The monitor is powered on and functioning.";
            document.getElementById("repairOptions5").style.display = "block";
        });

        document.getElementById("displayCableBtn").addEventListener("click", function (){
            diagnosticResult5.textContent = "The display cable is loose and not fully connected.";
            document.getElementById("repairOptions5").style.display = "block";
        });

        document.getElementById("inputSourceBtn").addEventListener("click", function () {
            diagnosticResult5.textContent = "The monitor is set to the correct input source.";
            document.getElementById("repairOptions5").style.display = "block";
        });

         const repairResult5 = document.getElementById("repairResult5");

        document.getElementById("monitorPowerFix").addEventListener("click", function () {
            repairResult5.textContent = "The monitor is already powered on. Try another repair";
            repairResult5.className = "error";
            document.getElementById("finishBtn").style.display = "none";
            
        });    

        document.getElementById("displayCableFix").addEventListener("click", function () {
            repairResult5.textContent = "SUCCESS! The display cable has been reconnected and the monitor is working normally.";
            repairResult5.className = "success";

            document.getElementById("finishBtn").style.display = "inline-block";
        });

        document.getElementById("inputSourceFix").addEventListener("click", function () {
            repairResult5.textContent = "The monitor is already set to the correct input source. Try another repair";
            repairResult5.className = "error";
            document.getElementById("finishBtn").style.display = "none";
            
        });

        document.getElementById("finishBtn").addEventListener("click", function () {
            document.getElementById("ticket5").style.display = "none";
            document.getElementById("completionScreen").style.display ="block";
             });
            document.getElementById("restartBtn").addEventListener("click", function () {
                location.reload();
            });
        


       



       
      


      

   