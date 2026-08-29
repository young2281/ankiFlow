async function generateCards({texts, detail, custom, apiKey}) {
  // const apiKey = await getApiKey();
  // prompt 계속 변경됨 -> const 대신 let 써야 함
  let prompt = "다음 내용을 학습용 플래시카드(Q 질문 영역, A 답변 영역으로 나누기 )로 만들어줘. "
    + "각 카드는 question, answer를 가진 객체로, JSON 배열로만 답해.";

  if(detail == "simple"){prompt+= "텍스트(줄바꿈으로 구분) 당 하나 또는 많은 내용 포함 시 두 개의 질문 카드를 만들고 대답은 단답이나 짧게 대답할 수 있는 질문으로 만들어줘 \n"}
  if(detail == "moderate"){prompt+= "텍스트(줄바꿈으로 구분)가 한문장일 때는 한 카드, 두 문장일때는 두 카드, 세 문장 이상일때는 세 카드를 만들고 대답은 충분한 설명의 한 문장으로 대답할 수 있는 질문으로 만들해줘\n"}
  if(detail == "detailed"){prompt+= "텍스트(줄바꿈으로 구분) 당 하나 또는 많은 내용 포함 시 두 개의 질문 카드를 만들고 대답은 단답이나 짧게 대답할 수 있는 질문으로 만들어줘 \n"}

  prompt+= custom + "\n 아래의 텍스트 기반으로 만들기: \n\n";
  prompt+= texts.join("\n"); 
  const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => null);
    throw new Error(`Gemini ${res.status}: ${errData?.error?.message ?? "요청 실패"}`);
  }

  const data = await res.json();

  console.log(data);
  return JSON.parse(data.candidates[0].content.parts[0].text);  
}
