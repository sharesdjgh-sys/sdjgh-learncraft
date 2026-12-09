# C안 작업 완료 팝업 사용법

Windows 데스크톱용 무음 완료 알림입니다. C안의 작업 기록 형태에 작은 분홍 체크 아이콘을 더했습니다. 자동으로 사라지지 않으며, 확인 버튼·X·팝업에 키보드 포커스가 있을 때 Esc로 닫습니다.

## 이 프로젝트

AGENTS.md에 완료 시 사용 규칙을 반영했습니다. 원본은 skills/task-complete-popup/이며, 기존 scripts/notify-task-complete.ps1 호출도 유지됩니다.

## 같은 PC의 다른 프로젝트

현재 환경의 개인 스킬 경로 C:/Users/LifeProfessor/.codex/skills/task-complete-popup/에 설치했습니다. 다른 프로젝트의 대화에서 다음처럼 요청하세요.

> $task-complete-popup을 사용해서 이번 작업과 필요한 확인이 모두 끝나면 완료 팝업을 띄워줘.

매번 요청하지 않으려면 해당 프로젝트의 AGENTS.md에 아래 규칙을 추가하세요. 이 작업에서는 다른 프로젝트나 전역 AGENTS.md를 자동 수정하지 않았습니다.

~~~markdown
## 작업 완료 알림
- 코딩 작업과 필요한 검증이 모두 끝나면 task-complete-popup 스킬을 사용해 무음 Windows 완료 팝업을 한 번 띄운 뒤 최종 답변한다.
- 현재 프로젝트 이름과 실제 완료한 작업 및 확인 항목만 표시한다. 작업이 막혔거나 미완료라면 완료 알림을 띄우지 않는다.
~~~

스킬 설치는 매 응답에 무조건 실행되는 시스템 훅을 등록하는 것이 아닙니다. 대화에서 호출하거나 프로젝트 지침에 명시해 사용합니다. 새 스킬이 선택 목록에 나타나지 않으면 앱을 다시 시작하고 새 대화에서 확인하세요. 현재 열려 있는 대화에서는 위 SKILL.md 파일 경로를 직접 알려 주어도 됩니다.

## 다른 PC / 저장소로 이동

skills/task-complete-popup 폴더 전체를 복사하세요. SKILL.md만 복사하면 실행 스크립트가 빠집니다. 현재 공식 Codex 문서의 저장소 경로는 <프로젝트>/.agents/skills/task-complete-popup/, 사용자 경로는 ~/.agents/skills/task-complete-popup/입니다. 이 세션은 ~/.codex/skills/를 실제 스킬 루트로 제공하므로 설치 시 그 경로를 사용했습니다. 대상 앱이 읽는 스킬 위치 한 곳에 설치하고 중복 등록은 피하세요.

Windows PowerShell 5.1과 WPF를 사용할 수 있는 로컬 Windows 데스크톱이 필요합니다. Mac/Linux나 원격 클라우드에서 실행해 이 PC에 알림을 보내는 기능은 아닙니다. API 키나 알림 계정은 필요하지 않습니다.

## 직접 실행 / 다른 코딩 도구

UTF-8 JSON 파일을 작성합니다. checks는 실제 확인 항목만 넣고, 없으면 빈 배열로 둡니다. resultUrl은 선택 사항이며 HTTP(S) 주소만 허용합니다.

~~~json
{
  "project": "내 프로젝트",
  "title": "화면 개선을 마쳤어요.",
  "message": "모바일 메뉴와 버튼 간격을 다듬었습니다.",
  "checks": ["모바일 메뉴 열기와 닫기 확인"],
  "resultUrl": "http://localhost:3000"
}
~~~

~~~powershell
& 'C:\Users\LifeProfessor\.codex\skills\task-complete-popup\scripts\start-popup.ps1' -PayloadPath 'D:\내 프로젝트\.cache\popup.json' -OutputDirectory 'D:\내 프로젝트\.cache\completion-popup'
~~~

다른 코딩 도구에서는 해당 도구의 프로젝트 지침 파일에 완료 시 이 스크립트를 실행하도록 적을 수 있습니다. Codex 스킬 호출 문법을 다른 도구가 그대로 지원한다고 가정하지 마세요. 콘솔 실행 도구는 비대화형·숨김 모드를 사용해야 하며, 내부 팝업 프로세스는 런처가 숨김으로 시작합니다.

출력 JSON의 Displayed가 true이고 Stderr가 비어 있는지 확인합니다. Preview에 실제 팝업 PNG, Stdout/Stderr에 로그가 저장됩니다. -PreviewOnly를 추가하면 알림 없이 PNG만 만들며 Displayed는 false입니다.

공식 스킬 등록·호출 문서: https://learn.chatgpt.com/docs/build-skills
