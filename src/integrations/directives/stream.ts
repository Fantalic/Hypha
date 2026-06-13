export const stream = (el, { value, modifiers, expression }, { Alpine, effect, cleanup }) =>{
    el.xStream = {
        start(){
            const eventSource = new EventSource(expression);
            eventSource.onmessage = function(event) {
                // console.log("on message")
                const messageDiv = document.createElement('div');
                messageDiv.innerHTML = event.data; // Set the inner HTML with the received data
                el.appendChild(messageDiv);
                const scripts = messageDiv.getElementsByTagName('script');
                for (let script of scripts) {
                    eval(script.innerText); // Execute the script
                }
            };

            eventSource.onerror = function() {
                console.error("EventSource failed.");
                eventSource.close();
            };
        }
    }

    cleanup(() => {

    })
}

export const streamTrigger = (el, { value, modifiers, expression }, { Alpine, effect, cleanup }) =>{
    let getData = Alpine.evaluateLater(el,expression)
    effect(() => {
        getData((data) => {
            console.log("START STREAM ??")
            console.log(data)
            if(data){
                el.xStream.start()
            }
        })
    })
    cleanup(() => {

    })
}

