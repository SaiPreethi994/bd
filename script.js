const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");
const message = document.getElementById("message");
const wishBtn = document.getElementById("wishBtn");

const birthdayMessage = `Dear Ajith,

You are honestly the best senior I have ever met. ✨

You have inspired me a lot, probably more than you even realize. Your attitude, the way you carry yourself, and the things you do have taught me and motivated me in so many ways.

I am genuinely grateful that I got to meet someone like you. Having a senior who inspires and motivates me is something I will always be thankful for. 💙

I hope this new chapter of your life brings you all the happiness, success, and beautiful moments you deserve.

Keep inspiring.
Keep shining.
And most importantly, keep being the amazing person you are.

Happy Birthday, Ajith! 🎂✨

— From your junior, with lots of respect 💙`;

surpriseBtn.addEventListener("click", function () {
    document.querySelector(".hero").classList.add("hidden");
    surprise.classList.remove("hidden");

    typeMessage();
});

function typeMessage() {
    let index = 0;

    function type() {
        if (index < birthdayMessage.length) {
            message.textContent += birthdayMessage.charAt(index);
            index++;
            setTimeout(type, 25);
        }
    }

    type();
}

wishBtn.addEventListener("click", function () {
    alert("💙 And when I become the CEO of a company someday, your job is already reserved. 😌💼✨");
});