/*
lis = document.querySelectorAll("header li");

lis.forEach(element => {
    element.addEventListener("click", function(e) {
        console.log(element.textContent);

        page = "";

        if (element.textContent == "홈") {
            page = "main.html";
        }
        else if (element.textContent == "로그인") {
            page = "login.html";
        }
        else if (element.textContent == "회원가입") {
            page = "member.html";
        }
        else if (element.textContent == "게시판") {
            page = "board.html";
        }

        xhttp = new XMLHttpRequest();
        xhttp.open("get", "/js/" + page);
        xhttp.send();

        xhttp.onreadystatechange = function() {

            let main = document.getElementById("main");
            main.innerHTML = xhttp.responseText;
        }
    });
});
*/

function sendQuestion() {
    const result = document.getElementById("result");
    const question = document.getElementById("question");

    // <textarea></textarea>는 태그가 열고 닫음에도 불구하고 value를 사용함
    if (question.value.trim() !== "") {
        // ("내용이 있네요");

        const body = {
            "model": "k-exaone_v2.5",
            "messages": [{"role": "system", "content": "당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"},
                {"role": "user", "content": `${question.value.trim()} 100자 이내 답변`}],"max_tokens": 2048,"temperature": 0.7
        };

        apikey = "sk-MoA_06SwaSw33ElB_Q0XW_EZcPDeGh7sci1VE1Z8QiE";
        xhttp = new XMLHttpRequest();
        xhttp.open("post", "http://127.0.0.1:3000/api/chat", true);
        xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify(body));

        xhttp.onload = function() {
            obj = JSON.parse(xhttp.responseText);
            result.textContent = obj.choices[0]["message"]["content"].trim();
        }

    }
    else {
        alert("내용이 없네요");
        question.focus();
        return;
    }
}
