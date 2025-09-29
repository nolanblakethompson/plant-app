export class BackgroundChanger {
// Class method or shorthand function
    constructor(content) {
        this.content= content;
    }
// Class method or shorthand function

    setBackground(imagePath) {
        fetch(imagePath)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Image not found: ${imagePath}`);
                }
                return response.blob();
            })
            .then(() => {
                this.content.style.backgroundImage = `url(${imagePath})`;
                this.content.style.backgroundSize = "cover";
                this.content.style.backgroundPosition = "center";
                
            })
            .catch(error => {
                console.error("Error fetching background image:", error);
            });
    }
// Class method or shorthand function

    setBgDarkGreen() {
        const imagePath = './assets/bg-15.png';
        this.setBackground(imagePath);
    }
// Class method or shorthand function

    setBgGreen() {
        const imagePath = './assets/bg-16.png';
        this.setBackground(imagePath);
    }
// Class method or shorthand function

    setBgPink() {
        const imagePath = './assets/bg-17.png';
        this.setBackground(imagePath);
    }
}
