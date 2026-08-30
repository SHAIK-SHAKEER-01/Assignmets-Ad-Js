//TASK 2.1 Refactor a Large Temporary Allocation



// function getArrayMetrics(elementCount = 5_000_000) {
//   let totalLength = 0;

//   for (let i = 0; i < elementCount; i++) {
//     const str = `element_${i}`; 
//     totalLength += str.length;
//   }

//   const averageLength = elementCount > 0 ? totalLength / elementCount : 0;

//   return { totalLength, averageLength };
// }


// const metrics = getArrayMetrics();
// console.log(metrics); 









//TASK 2.2 Detached DOM Cleanup Controller


function createModalController(modalId){
    let modalElement = document.createElement("div")
    const handleClick = (e) => {
        modalElement.addEventListener("click", handleClick)
        appendModalToDOM()
    };
    function tearDown(){
        modalElement.removeEventListener("click", handleClick)
        modalElement.remove()
        modalElement = null
    }
}










//TASK 2.3 Event Listener Cleanup Controller



// function createPoller(endpoint, intervalMs){
//     let timerId = setInterval(() => {
//     }, 1000);
//     let buffer = [];
//     function stop() {
//          if (timerId !== null) {
//          clearInterval(timerId);
//          timerId = null;
//          buffer = null;
//      }
//      stop()

//     }
    
// }
// createPoller()







// TASK 2.4 Event Listener Unbinding




// Problematic Pattern:
// element.addEventListener("click", () => console.log("clicked"));
// element.removeEventListener("click", () => console.log("clicked")); // Fails to unbind

// // Correct Pattern:
// const handleClick = () => console.log("clicked");
// element.addEventListener("click", handleClick);
// element.removeEventListener("click", handleClick); // Unbinds successfully






