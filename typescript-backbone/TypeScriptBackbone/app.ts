"use strict";

class Greeter {
    element: HTMLElement;
    span: HTMLElement;
    timerToken = 0;

    constructor(element: HTMLElement) {
        this.element = element;
        this.element.innerHTML += "The time is: ";
        this.span = document.createElement('span');
        this.element.appendChild(this.span);
        this.span.innerText = new Date().toUTCString();
    }

    start() {
        this.timerToken = setInterval(() => this.span.innerHTML = new Date().toUTCString(), 500);
    }

    stop() {
        clearInterval(this.timerToken);
    }

}

window.onload = () => {
    const el = document.getElementById('content')!;
    const greeter = new Greeter(el);
    greeter.start();
};
