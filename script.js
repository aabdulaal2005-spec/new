const text = `
أردت أن أكتب لك هذه الرسالة لأقول لك شيئًا قد لا أقوله كثيرًا بالكلام،
لكنك نعمة كبيرة في حياتي.

وجودك بجانبي يشعرني بالأمان،
وضحكتك تجعل الأيام أخف،
وحتى في أصعب اللحظات، مجرد معرفتي أنك موجودة يكفيني.

شكرًا لأنك أختي،
وشكرًا على قلبك الطيب،
وعلى دعمك، وعلى حبك الصادق.

أتمنى لك أيامًا مليئة بالفرح،
وأحلامًا تتحقق،
وابتسامة لا تفارق وجهك أبدًا 🤍

أحبك أكثر مما تتخيلين
`;

let i = 0;

function openLetter() {
    document.querySelector(".envelope").classList.add("open");
    typeWriter();
}

function typeWriter() {
    if (i < text.length) {
        document.getElementById("message").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}
