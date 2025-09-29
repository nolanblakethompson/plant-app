export class Alert {
// Class method or shorthand function
    constructor() {
        this.alertContainer = document.createElement("div");
        this.alertContainer.style.position = "fixed";
        this.alertContainer.style.top = "120px";
        this.alertContainer.style.right = "20px";
        this.alertContainer.style.left = "50%";
        this.alertContainer.style.zIndex = "3000";
        document.body.appendChild(this.alertContainer);
    }
// Class method or shorthand function

    createAlert(message, type = 'neutral') {
        const alert = document.createElement("div");
        alert.style.marginBottom = "10px";
        alert.style.padding = "10px";
        alert.style.borderRadius = "5px";
        alert.style.color = "#fff";
        alert.style.fontSize = "14px";
        alert.style.maxWidth = "300px";

        if (type === "positive") {
            alert.style.backgroundColor = "#2e7d32";  
            alert.innerHTML = message;
            this.alertContainer.appendChild(alert);
            
            setTimeout(() => {
                alert.remove();
            }, 5000);
        } 
        else if (type === "warning") {
            alert.style.backgroundColor = "#FF9800"; 
            alert.innerHTML = message;
            this.alertContainer.appendChild(alert);
        
            const confirmButton = document.createElement("button");
            confirmButton.innerText = "Confirm";
            confirmButton.style.marginTop = "10px";
            confirmButton.style.padding = "5px 10px";
            confirmButton.style.border = "none";
            confirmButton.style.borderRadius = "3px";
            confirmButton.style.backgroundColor = "#fff";
            confirmButton.style.color = "#FF9800";
            confirmButton.style.cursor = "pointer";
            alert.appendChild(confirmButton);
        
            const cancelButton = document.createElement("button");
            cancelButton.innerText = "Cancel";
            cancelButton.style.marginTop = "10px";
            cancelButton.style.marginLeft = "10px";
            cancelButton.style.padding = "5px 10px";
            cancelButton.style.border = "none";
            cancelButton.style.borderRadius = "3px";
            cancelButton.style.backgroundColor = "#fff";
            cancelButton.style.color = "#FF9800";
            cancelButton.style.cursor = "pointer";
            alert.appendChild(cancelButton);
            
            return new Promise((resolve) => {
                confirmButton.addEventListener("click", () => {
                    alert.remove(); 
                    resolve(true); 
                });
        
                cancelButton.addEventListener("click", () => {
                    alert.remove(); 
                    resolve(false); 
                });
            });
        } 

        else if (type === "neutral") {
            alert.style.backgroundColor = "#2196F3";  
            alert.innerHTML = message;
            this.alertContainer.appendChild(alert);

            const closeButton = document.createElement("button");
            closeButton.innerText = "Dismiss";
            closeButton.style.marginTop = "10px";
            closeButton.style.marginTop = "10px";
            closeButton.style.marginLeft = "auto";
            closeButton.style.display = "block"; 
            closeButton.style.padding = "8px 16px"; 
            closeButton.style.backgroundColor = "#f44336"; 
            closeButton.style.color = "white"; 
            closeButton.style.border = "none";
            closeButton.style.borderRadius = "4px"; 
            closeButton.style.cursor = "pointer"; 
            closeButton.style.fontSize = "14px"; 
            alert.appendChild(closeButton);

            closeButton.addEventListener("click", () => {
                alert.remove();
            });
        }
    }
// Class method or shorthand function

    handleConfirmation(alert) {
        console.log("Confirmation received!");
        this.alertContainer.removeChild(alert);
        
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

