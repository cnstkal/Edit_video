# 작업 규칙 (Edit Video)
빌드 없는 정적 HTML/JS. 모션은 캔버스에 시간 `t`만으로 그린다. 앱마다 폴더 하나.

## 파일 나누기
- 새 앱은 `base.js`(공통 부품) + 저장 폴더 번호별 파일(`01-….js`)로 쪼갠다. 한 파일은 15KB 안쪽을 목표로 한다. 예: `safari/`, `music/`.
- 고칠 때는 해당 폴더 번호 파일만 열고, 모션은 `grep -n "'모션-id'" 폴더/*.js`로 찾는다.
- 줄이 길어서 파일을 통째로 읽지 않는다. `grep`이나 `cut -c`로 필요한 줄만 본다.
- 파일을 고치면 그 폴더 `index.html`의 `?v=` 숫자를 올린다. 다른 앱에서도 불러오면 그쪽도 올린다.

## 공용 부품
- **모든 앱은 `index.html`이 모션 앱(모션 고르기·수정·설정 탭), `live.html`이 직접 써보기다(사용자 요청).** 요청서가 '새 프로젝트'나 React를 말해도 모션 앱을 빼지 않는다.
- `ios/kit.js` 그리기 도구(K), `ios/app.js` 화면·저장, `ios/nozoom.js` 확대 방지(모든 페이지에 필수)
- `faceid/base.js` FID, `home/base.js` HM, `island/base.js` DI, `control/base.js` CC, `calls/base.js` PH, `keys/base.js` KY, `maps/base.js` MP, `safari/base.js` SF, `calendar/base.js` CL, `notes/base.js` NO, `insta/base.js` IG(아이콘·버튼·시트·아래 탭, `insta/screens.js` 피드·스토리·릴스·댓글·프로필 화면, `insta/dmparts.js` 대화방), `youtube/base.js` YT(레이어 선택 `media`·`ui`, 불러오기 연출 `anim`·`ap`), `kakao/base.js` KK(말풍선·대화방·아이콘, `kakao/screens.js` 친구·채팅 목록·프로필·통화 화면; IG 다음에 불러옴), `x/base.js` XA(게시물 `post`·타임라인 `feed`·아래 탭 `nav`, `x/screens.js` 상세·작성·검색·알림·채팅·프로필·스페이스·설정 화면), `naver/base.js` NV(검색창 `hbar`·`sbox`, 아래 탭 `nav`, 단추 `btn`, 목록 `rows`, 시트 `sheet`; `naver/art.js` 기본 사진·상품 그림과 추천 표정 `NA`, `naver/screens.js` 홈·검색·결과 화면; 유튜브 `art.js` 다음에 불러옴), `bereal/base.js` BR(언제나 어두운 화면, 앞뒤 사진 `dual`, 흐림 `blur`; `bereal/screens.js` 피드·카메라·댓글·프로필·달력·푸시; 그림은 `naver/art.js`를 같이 씀), `facebook/base.js` FB(반응 `rx`, 아래 탭 `nav`, 단추 `btn`, 목록 `rows`, 시트 `sheet`; `facebook/screens.js` 피드·게시물·댓글·스토리·릴스·친구·그룹·프로필·메신저; 그림은 `naver/art.js`; 모션 이름 앞에 묶음 이름이 저절로 붙음), `tinder/base.js` TD(카드 더미 `deck`, 반응 단추 `acts`, 표시 `stamp`, 아래 탭 `nav`; `tinder/screens.js` 상세·매치·LIKE·둘러보기·채팅·프로필·설정·구독), `tiktok/base.js` TO(언제나 검은 화면, 피드 한 화면 `scene`, 위 탭 `head`, 아래 탭 `nav`, 아이콘 `q`; `tiktok/icons.js`의 아이콘은 직접 써보기와 같이 씀; `tiktok/screens.js` 댓글·공유·검색·프로필·DM·카메라·편집·게시·음원; 그림은 `youtube/art.js` 장면), `fromm/base.js` FO(언제나 밝은 화면, 아래 탭 `nav`, `fromm/screens.js` 목록·대화방 `room`·크게 보기 `vbar`·프로필·이용권·알림; 그림·로고·아이콘은 `fromm/art.js` FA), `bubble/base.js` BU(언제나 밝은 화면. FO 다음에 불러와 사진·아이콘·단추를 같이 씀; 로고 `logo`·하트 막대 `dbar`·말풍선 `bub`; `bubble/screens.js` 목록·대화방·기념일·이용권·배경), `popup/base.js` PO(어디서나 쓰는 팝업 창 `PO.dlg`), `music/base.js` MU (`music/clips.js`는 처음 만든 17개, `music/screens.js`는 여러 파일이 같이 쓰는 화면)

- 첫 화면(`index.html`)은 전체·SNS·비디오·엔터테인먼트·생활·기본앱으로 나뉜다(사용자 요청). 새 앱은 맞는 `<section class="cat">`에 넣는다.

## 화면 규칙
- 상태 막대(시간·아일랜드·신호)는 `PH.bar()`로 그린다. 직접 그릴 때는 `K.sbar()&&`를 앞에 붙여야 끄기가 된다.
- 영상 길이: 스크롤·넘기기는 자리를 `K.roll(t,자리,한 번 거리,끝)`으로 감싸면 길이만큼 이어진다. 진행 막대류는 `kit.js`의 `STR`에 id를 넣는다. 나머지는 저절로 머문다.
- 모션에 `free=1`을 주면 길이를 늘리거나 줄일 때 속도가 바뀌지 않고 `K.len()`으로 정한 길이를 받아 스스로 맞춘다. 예: `screenshot-preview`.
- 사진 자리(`slot`)에는 영상도 들어간다. 따로 할 일 없음.
- 글자는 Pretendard, 자간 -2%. 이모지는 아이폰 기본 이모지(`emoji/`).
- 보이는 글자는 `L(한국어, 영어)`나 `T(글자)`, 사진 자리는 `slot(이름, 설명)`으로 써서 모두 바꿀 수 있게 한다.
- 저장은 MOV(투명)와 MP4(그린스크린) 두 가지. 끝 페이드아웃은 기본 꺼짐. 비슷한 모션은 따로 만들지 말고 `opts`로 묶는다.
- 화면이 열릴 때 하나씩 올라오는 효과는 `S(t,a+i*.07,…)` 대신 `K.en(S,t,a,i*.07,…)`로 쓴다. 그래야 수정 탭의 '등장 효과' 끄기가 된다.
- 같은 모션이 다른 앱에 이미 있는지 먼저 확인한다.
- 폰 모양 끄기: 모든 앱 공통(`localStorage` `edit-video-phone`). `K.render`가 393×852 모션을 영상 비율에 꽉 채우고, `clip`·`rr`가 화면 전체 크기의 둥근 모서리를 0으로 바꾼다. 새 앱은 화면을 `clip(0,0,393,852,55,…)`으로 자르기만 하면 저절로 된다.
- 여러 모션 이어 붙이기: 셈·그리기 `ios/seq.js`, '이어서' 탭 화면 `ios/seq-ui.js`(전역 SEQ). `set.seq=[{id,o,e,d,k,f,p}]`(`o` 고르기 값, `e` 그 칸만의 문구, `d` 재생 시간, `k` 넘어가는 방법, `f` 넘어가는 시간, `p` 누르는 자리). `joint()`가 앞 끝과 뒤 처음을 견줘 같으면 그대로 잇고, 다르면 실제 손동작(탭 누르기·옆으로 열기·뒤로·스크롤·판 내리기·위로 넘기기)을 고른다. 넘어가는 동안 `PH.bar`는 `K.bq`로, PC 창의 마우스는 모션이 직접 그리지 않고 `K.mq`로 경로만 받아, `track()`이 전체 영상에 하나뿐인 경로로 잇고 `where()`·`pointer()`가 그린다(모션의 첫 자리 `P[0]`은 첫 칸에서만 쓰고, 손이 옮겨 갈 시간이 모자라면 `lag`·앞 칸 끝을 늘림). 새 PC 앱의 마우스는 꼭 `K.mouse(t,P,화살표,최대 이동 시간,pr)`로 그리고 `K.ptr`와 `K.WIN`(창 크기가 모션마다 다르면 `K.DESK`=부품 묶음 번호)을 정한다. 누르는 순간은 앞뒤 자르기에서 빼지 않는다. 창 상태(체크·글자·대화 내용 등)는 버디버디처럼 `K.keep`을 정하고 화면 함수에서 `hold(창, s, 이어받을 값들, 상대)`를 부르면 다음 칸으로 넘어간다(`K.st`, 혼자 재생할 때는 없음). 소리는 `sound.js`의 `join()`이 칸을 넘어 이어지는 반복음을 하나로 합치고 경계의 겹친 소리를 뺀다.
- 수정 탭: `kit.js`가 그리는 동안 나온 글자·이모지를 저절로 모아 목록으로 만든다(`O.edit['~글자']`). **색은 고칠 수 없다(사용자 요청).** 색 칸을 다시 만들지 말고, 이름에 '색'이 든 옵션도 `app.js`의 `CLO`가 숨기니 새로 넣지 않는다. 기본 그림처럼 목록에 안 나와야 하는 것은 `K.quiet(()=>…)` 안에서 그린다. 예: `youtube/art.js`.
- 수정 탭 화면은 `ios/edit.js`(전역 EDT): 살필 때 글자·사진이 놓인 자리(`used.d`)를 적어 두고, 화면을 부분마다 잘라 그림 + 같은 번호 칸으로 보여 준다. 한 번도 안 그려진 글자는 칸을 만들지 않는다. '없는 것 추가'(글자·사진·부분 복사)는 `set.add[모션id]`, `K.extra`가 그린다. 자리마다 따로 고쳐야 하는 글자는 `T` 대신 `K.tk(열쇠,글자)`, 항목을 더하고 뺄 수 있는 목록은 `K.list(이름,기본 번호들,{n,t,mk})`(예: 당근 `LL`)로 쓰면 수정 탭에 저절로 나온다.
- **수정 탭에는 쓰는 사람이 실제 앱에서 바꿀 수 있는 것만 둔다(이름·사진·글 등). 단추·메뉴·화면 제목은 고정(사용자 요청).** 흔한 단추 이름은 `kit.js`의 `UIW`가 막고, 그 밖의 고정 문구는 `K.F`로 쓴다. 고칠 칸을 정확히 정하려면 모션에 `c.form`을 준다(예: `kakao/09-profile.js`).
- 새 화면에 단추·메뉴·안내 글을 더하면 그 앱 `fixed.js`(`K.fixed`)에도 적거나 `K.F`로 그린다. 그래야 수정 탭에 칸이 안 생긴다.
- 수정 탭은 `텍스트`·`이미지` 두 탭으로 나뉜다(`set.et`, `app.js`의 `fill`). 글은 텍스트, 사진은 이미지에만 둔다. 전용 칸(`type:'ui'`)은 `h.m`('t'·'p')을 보고 그 탭 몫만 만든다. '저장할 레이어'는 사용자 요청으로 화면에서 뺐으니(`CLO`) 다시 내지 않는다. 고르기 옵션과 속도·길이는 설정 탭 맨 위에 있다.
- 유튜브 댓글: `youtube/05-set.js`가 한 세트(사진·닉네임·날짜·내용·좋아요·답글 수·채널 주인 하트)를 `O.opt.cmts`에 담는다. 수정 탭에서 개수 제한 없이 더한다. 유튜브는 `K.noAdd`로 '없는 것 추가'를 끈다. 고칠 수 없는 글자는 `K.F(한국어, 영어)`로 쓴다.
- 소리·폰 모양 칸은 설정 탭에 있다. 보일 자리는 늘 전부(고르는 단추를 다시 만들지 않는다).
- `rl`: 1 문서로 확인, 2 실제 기능이지만 세부는 새로 그림, 3 설명용 연출.

- **채팅은 언제나 입력칸 바로 위에서 시작한다(사용자 요청).** 대화가 짧으면 위가 비어야 한다. 새 채팅 앱도 같게.

## 오디오
- 영상에 넣는 소리: 어느 모션 몇 초에 무슨 소리인지는 `ios/sound-map.js`에 적고, 섞기·미리 듣기·칸은 `ios/sound.js`. 글자 길이처럼 시각이 바뀌는 것은 그리기 코드에서 `K.at('이름',초)`로 알려 준다. 기본은 꺼짐. MOV는 PCM, MP4는 AAC(브라우저가 못 만들면 WAV 따로).
- 소리는 사용자가 준 파일만 쓴다(사용자 요청으로 만든 효과음을 모두 지움). `audio/files/`에 넣고 `audio/00-files.js`에서 `AU.file()`로 등록, 앞뒤 빈 곳은 잘라서 넣는다. 영상에 넣는 소리도 이것과 '내 소리'만이고, 새 파일을 넣으면 `ios/sound-map.js`의 `OK`에도 이름을 적는다. `audio/synth.js`는 목록 틀(AU)과 버디버디 직접 써보기 효과음용.

## 버디버디 (`buddy/`)
- `index.html`은 다른 앱과 같은 모션 앱(모션·수정·설정 탭, MOV·MP4). 파일은 `buddy/m/`: `base.js` BD(Galmuri 글자 `tx`·`rich`, 창 `win`, 청록 틀 `skin`, 단추 `btn`, 메뉴 `menu`, 알림 `toast`, 마우스 `mouse`, 이미지 칸 `pic`), `screens.js` 로그인·메인, `screens2.js` 대화·쪽지·문자·통화·홈피·버디챗, `01`~`09` 묶음별 모션. 좌표는 창 픽셀. 도트 그림과 글꼴을 받은 뒤 `ios/app.js`를 켠다. 소리는 `audio/05-buddy.js`.
- `m/`을 고치면 Editsoceur 저장소 `buddy/lib/`(정지 화면판)에도 다시 복사한다. `base.js`는 `K.mouse`를 쓰므로 `ios/kit.js`도 같이 옮긴다(마우스만 바뀐 것은 정지 화면에 영향이 없어 아직 안 옮김).
- `live.html`("직접 써보기")은 진짜 HTML 창이다. 아래는 그 설명. 글꼴은 둘 다 `font/Galmuri11`이고 Pretendard 규칙은 쓰지 않는다. 확대 방지는 그대로 쓴다.
- `wm.js` 창 관리(`W.open/menu/msg/ask/anim`), `core.js` 저장 값 `S`·이미지 칸 `IMG`·소리 `SN`·답장 흉내 `SIM`, `login.js` 로그인, `main.js` 메인 창, `note.js` 쪽지·애니쪽지, `talk.js` 대화, `chat.js` 이모티콘·버디챗, `friend.js`, `home.js` 홈피·아바타, `file.js`, `etc.js`, `desk.js` 배경색·연출 도구(바탕화면·작업 표시줄은 사용자 요청으로 없앰).
- 누르기는 `data-a`(한 번)·`data-d`(두 번)·`data-c`(오른쪽) 이름으로 창의 `on`·`dbl`·`ctx`에 연결한다.
- 캐릭터는 그리지 않는다. 그 자리는 `IMG.slot(이름,…)` 이미지 칸으로 둔다. 신발 아이콘(`logo-*`, `ic-shoe*`)과 로그인 그림은 사용자가 준 원본이라 다시 그리지 않는다. 창 모양은 사용자가 준 실제 화면 사진 기준(흰 윗줄 + 연한 청록 칸 + 맨 밑 소식 줄, `g.skin`; 애니쪽지만 `g.skinA`). 아이콘은 20칸(`ic-`)·28칸(`ib-`) 도트: `tools/icons.js`를 고치고 `node buddy/tools/bake.js`로 다시 만든다. 원본 화면·사용자 그림에서 딴 아이콘은 `bake.js`의 `KEEP`에 있어 덮어쓰지 않는다. 사용자가 아이콘 모음 그림을 주면 그대로 붙이지 말고 `tools/dot.py`처럼 칸마다 색을 찍어 도트로 만든다(큰 것 `ib-이름` 28칸, 윗줄용 `ib-s-이름` 22칸, 작은 것 `ic-이름` 20칸 안에 15~16칸; 더 크게 하지 말 것).

## 틱톡 (`tiktok/`)
- `index.html`은 다른 앱과 같은 모션 앱. `live.html`("직접 써보기")은 진짜 HTML 앱이고 파일은 `tiktok/live/`: `core.js` 저장 값·기기 파일(IDB)·화면 겹치기·뒤로 가기, `feed.js` 재생기, `sheets.js` 댓글·공유, `search.js`, `profile.js`, `inbox.js`, `upload.js` 녹화·편집·게시, `panel.js` 바깥 제작 도구(글·숫자·영상 바꾸기). 누르기는 `data-a` → `A[이름]`.
- 샘플 영상 `tiktok/v/`는 `tiktok/tools/`로 직접 만든 것. 실제 앱 화면 기준은 앱스토어 공식 화면. 실제 앱에 없는 기능은 넣지 않는다.

## 프롬 (`fromm/`)
- 구성은 틱톡과 같음: `index.html` 모션 앱, `live.html` 직접 써보기(`fromm/live/`: `core.js` 저장 값·화면 겹치기, `main.js` 탭·프로필·이용권·알림·설정, `chat.js` 대화방·답장·도착 흉내, `viewer.js` 사진·동영상 크게 보기, `panel.js` 제작 도구). 전역 `FR`.
- 화면 기준은 앱스토어 공식 화면(id1641293296). 가격은 앱스토어 앱 내 구입 표기만 쓴다(인원당 ₩5,000/1개월). 확인되지 않은 기능(팬 사진 첨부 등)은 넣지 않거나 제작 도구에서 끈 상태로 둔다. 실시간 연동인 것처럼 쓰지 않는다.
- 아티 사진 `p/`는 `node fromm/tools/bake.js`로 구운 가상 인물 그림. 동영상은 `tiktok/v/`를 같이 쓴다.

- 채팅은 '채팅하기' 한 모션(`ios/talk.js`, 프롬·버블 공용): 수정 탭에서 줄마다 누가(아티/나) 무엇을(메시지·답장·사진·동영상·음성·이모티콘) 보낼지 정하면 차례대로 오고 가고 길이는 저절로 맞춰진다. 말풍선·연속·전송처럼 채팅 모션을 다시 쪼개지 않는다. 같은 화면의 다른 동작은 `K.mix`로 한 칸에 묶고, 모션을 합치면 옛 id를 `K.MOVE`에 적어 이어서 목록을 옮긴다.

## 버블 (`bubble/`)
- `index.html` 모션 앱, `live.html` 직접 써보기. 뼈대(`core.js`·`chat.js`·`viewer.js`·`panel.js`·`style.css`)는 `fromm/live/` 것을 그대로 불러오고 다른 점만 `bubble/live/`에 둔다: `data.js` 샘플·번역(`window.FRC`), `room.js` 대화방 겉모습과 규칙(`FR.CH`), `main.js` 목록·프로필·이용권·알림·설정, `menu.js` 방 메뉴·배경·이모티콘(뒤에 불러와 덮어씀). `fromm/live/`를 고치면 두 앱의 `live.html` `?v=`를 같이 올리고 둘 다 시험한다.
- 화면 기준은 앱스토어 공식 화면(id6618122661). 이용권은 그룹별 인원권, 값은 앱스토어 표기만(`BA.PR`), 없는 값은 적지 않는다. 번역은 준비된 문장만.
- 이름은 `{n}`, 조사까지 맞출 때 `{n}[아]`·`[이]`·`[은]`·`[이가]`·`[을]`(`BA.say`). 함께한 날은 시작한 날이 1일.

## 위버스 (`weverse/`)
- `index.html` 모션 앱, `live.html` 직접 써보기. 뼈대는 `fromm/live/` 것을 그대로 쓰고 나머지는 `weverse/live/`: `data.js` 샘플(커뮤니티 4곳, `window.FRC`·`WD`), `main.js` 홈·검색·알림·탭(`window.WV`), `com.js` 커뮤니티·포스트·댓글, `media.js` LIVE·미디어·파티, `dm.js` DM·젤리, `shop.js` 샵·Spot, `more.js` 내 정보·설정·팬레터·앱 아이콘, `panel.js` 제작 도구와 시작. 보고 있는 화면은 `WV.cx`.
- 화면 기준은 앱스토어 공식 화면(id1456559188). 로고 경로는 `art.js`의 `WA.G`. 글쓰기·알림·More·Spot·팬레터 안쪽은 확인 못 해 새로 짠 것. 아티스트·상품·이벤트·가격은 모두 지어낸 샘플이고 결제는 모의만(외부 결제 연결 금지).
- 새 클래스는 모두 `x`로 시작. 기본 사진은 `fromm/p`·`tiktok/v` 것을 같이 쓴다.

## 에브리타임 (`everytime/`)
- `index.html` 모션 앱, `live.html` 직접 써보기. 뼈대(`core.js`·`viewer.js`·`style.css`)는 `fromm/live/` 것을 그대로 쓰고 나머지는 `everytime/live/`: `data.js` 샘플(학교 3곳, `window.FRC`), `main.js` 홈·탭·검색·알림(`window.ET`), `board.js` 게시판·글·댓글, `time.js` 시간표·강의, `chat.js` 채팅·쪽지, `campus.js` 학식·캠퍼스·책방·내 정보, `panel.js` 제작 도구와 시작. 저장 값은 `S.sc[S.sch]`에 학교마다 따로.
- 화면 기준은 앱스토어 공식 화면(id642416310, 8.5). 아래 탭은 홈·시간표·게시판·채팅·혜택. 혜택 탭 안쪽은 확인 못 해 샘플. 학교·교수·강의평·식단은 모두 지어낸 것만 쓴다.
- 익명 번호는 글마다 `p.nm`에 처음 쓴 순서로 저장하고 지워도 안 바뀐다. 글쓴이는 글과 댓글이 모두 익명일 때만 표시.
- 글 화면(공감·댓글·스크랩 줄, 댓글 오른쪽 회색 단추, 아래 입력칸)은 사용자가 준 실제 화면 캡처 기준. 채운 아이콘은 `eupg`·`ecmg`·`esvg`·`eplg`.
- 새 클래스는 모두 `y`로 시작(뼈대 `style.css`의 짧은 이름과 겹치지 않게).

## 디스코드 PC (`discord/`)
- 폰이 아니라 Windows 창이다. 폰 틀·아래 탭을 넣지 않는다. `index.html` 모션 앱, `live.html` 직접 써보기.
- 모션: `discord/m/`의 `base.js` DM(창 1200×750 `frame`, 서버 `rail`, 채널 `chan`, DM 목록 `dms`, 대화 `log`·`msg`, 입력칸 `comp`, 멤버 `mem`, 한 장 `scene`·`dscene`, 창 `modal`, 화살표 `mouse`), `01`~`07` 묶음. 사진을 받은 뒤 `ios/app.js`를 켠다. 테마는 `th` 옵션.
- 직접 써보기: 뼈대는 `fromm/live/core.js`만 쓰고(`init`은 부르지 않음) 나머지는 `discord/live/`: `data.js` 샘플, `main.js` 네 칸·이동(`window.DX`), `chat.js` 메시지·창, `people.js` 친구·DM·프로필, `side.js` 스레드·포럼·검색, `voice.js` 음성·화면 공유, `server.js` 서버·채널 만들기, `sets.js` 설정, `panel.js` 단축키·제작 도구(F2).
- 음성·카메라·화면 공유는 흉내다. 화면에 "연습용 화면"이라고 적어 둔다. 아이콘은 Material Design Icons(`art.js`), 로고는 Simple Icons.

## 줌 PC (`zoom/`)
- Windows 창이다. 폰 틀·아래 탭을 넣지 않는다. `index.html` 모션 앱, `live.html` 직접 써보기. 아이콘·로고 `art.js`(ZA), 가상 인물은 `fromm/art.js`의 `FA.por`.
- 모션: `zoom/m/`의 `base.js` ZM(창 1200×750, 본 창 `frame`·`home`·`chat`, 회의 창 `meet`·`gal`·`tile`·`bar`, 창 `modal`·`pop`, 화살표 `mouse`), `01`~`07` 묶음. 사진을 받은 뒤 `ios/app.js`를 켠다.
- 참가자: `m/people.js`가 명단(최대 20명)을 `O.opt.zppl`에 담는다. `V`에 `pp:처음 인원`을 주면 명단 칸이 붙고 `fn(t, 자리 번호들)`로 불린다. 새 회의 모션은 인원을 고정하지 말고 이 명단을 쓴다.
- 직접 써보기: `zoom/live/`의 `data.js` 샘플, `main.js` 창·메뉴(`window.ZX`), `home.js` 홈·예약·참가, `meet.js` 회의(`ZX.MT`), `chat.js`, `cal.js` 캘린더·연락처·전화, `hub.js`, `sets.js`, `panel.js` 단축키·제작 도구(F2). 뼈대는 `fromm/live/core.js`.
- 화면 기준은 왼쪽 메뉴로 바뀐 6.7.0 이후. 카메라·마이크·화면 공유·전화는 흉내이고 화면에 그렇게 적어 둔다.

## 챗GPT (`chatgpt/`)
- `index.html` 모션 앱, `live.html` 직접 써보기. 아이콘·로고 `art.js`(GA, Lucide·Simple Icons). 화면 기준은 2026-11에 나온 새 모바일 디자인(홈·dot·더 보기 탭) 하나만. 옛 화면과 섞지 않는다.
- 모션: `chatgpt/m/`의 `base.js` GM(입력창 `comp`, 답변 줄 `lay`→`drawR`, 말풍선 `bub`, 판 `sheet`, 메뉴 `menu`, 음성 원 `orb`), `screens.js` 화면(`home`·`room`·`side`·`more`…), `01`~`07`. 라이트·다크는 `O.dark`.
- 직접 써보기: 뼈대는 `fromm/live/core.js`·`viewer.js`, 나머지는 `chatgpt/live/`: `data.js` 샘플(`GD`), `md.js` 마크다운과 준비된 답변(`GG.answer`), `main.js` 홈·사이드바·풍선 메뉴·길게 누르기(`window.GX`), `chat.js` 입력창·답변, `voice.js`, `more.js` 프로젝트·이미지·스페이스·플러그인·GPT, `sets.js` 설정·요금제, `kb.js` 화면 속 아이폰 키보드(전역 `KBD`, 다른 앱에서도 불러 쓸 수 있음), `panel.js` 제작 도구.
- 답변은 준비된 글이고 진짜 AI가 아니다. 모델 이름·가격은 확인된 것(`GD.LV`·`GD.PL`)만 쓴다. 안쪽을 확인 못 한 곳(dot·Codex·금융 등)은 안내 화면만 둔다. 새 클래스는 모두 `g`로 시작.

## 사운드클라우드 (`soundcloud/`)
- `index.html` 모션 앱, `live.html` 직접 써보기. 아이콘·로고 `art.js`(SCA, Lucide·Simple Icons). 화면 글은 실제 앱처럼 영어, 샘플 제목·안내는 한국어. 아래 탭은 Home·Feed·+·Search·Library(Discover 탭은 지금 앱에 없음). 실제 앱은 검은 화면이지만 사용자 요청으로 흰 화면이 기본이고 다크를 고를 수 있다.
- 샘플 곡은 `node soundcloud/tools/bake.js`로 식만 써서 만든 진짜 소리 12개(`a/*.mp3`), 파형은 `a/peaks.js`(SCP). sped up·slowed는 같은 파일을 빠르기만 바꿔 튼다.
- 모션: `m/base.js` SC(파형 `wave`, 줄 `row`, 카드 `card`, 미니 플레이어 `mini`), `m/screens.js`, `01`~`07`. 사진을 받은 뒤 `ios/app.js`를 켠다.
- 직접 써보기: 뼈대는 `fromm/live/core.js`·`viewer.js`, 키보드는 `chatgpt/live/kb.js`. `live/play.js` 재생기(전역 `SX`, `SX.P`), `main.js` 홈·피드·검색·라이브러리, `full.js` 플레이어·대기열·댓글, `lib.js` 아티스트·플레이리스트·다운로드, `etc.js` 업로드·알림·설정, `panel.js` 제작 도구. 새 클래스는 모두 `c-`로 시작.
- 시험할 때는 Range를 지원하는 서버를 쓴다(`python -m http.server`는 소리 위치 옮기기가 안 됨).

## 핀터레스트 (`pinterest/`)
- `index.html` 모션 앱, `live.html` 모바일 직접 써보기, `pc.html` PC 웹 직접 써보기(폰 틀 없음, 너비 따라 열 수가 바뀜). 언제나 흰 화면. 모바일과 PC는 저장 칸(`edit-video-pinterest`)이 같고, 같이 열어 두면 `storage` 이벤트로 서로 바로 바뀐다.
- 직접 써보기: `live/data.js` 샘플(`SD`), `live/common.js` 두 화면이 같이 쓰는 기능 전부(전역 `PN`; 저장·보드·만들기·댓글·메시지·검색), `live/mob.js` 모바일 배치, `live/pc.js` PC 배치(주소 `#/pin/…`로 이동, F2 제작 도구), `live/panel.js` 제작 도구. 기능은 `common.js`에, 배치만 `mob.js`·`pc.js`에 고친다. PC는 `common.js` 앞에서 `window.PCW=1`. 새 클래스는 `p-`(공용·모바일)·`w-`(PC).
- 모션: `m/base.js` PI(벽돌 배치 `lay`·`mas`, 카드 `card`, 저장 단추 `save`, PC 창 `win`·`VP`), `m/screens.js` 화면, `01`~`07`. 06 묶음만 PC 창(1200×750)이다. 사진을 받은 뒤 `ios/app.js`를 켠다.
- 그림 `p/x*.jpg`는 `tools/bake.py`로 식만 써서 만든 것. 로고 경로는 `art.js`(PIA).

## 넷플릭스 (`netflix/`)
- `index.html` 모션 앱, `live.html` 모바일 직접 써보기, `pc.html` PC 웹 직접 써보기. 언제나 검은 화면. 저장 칸(`edit-video-netflix`)은 하나이고 찜·이어보기·좋아요·검색은 프로필 안(`S.pf[]`)에 들어 있어 섞이지 않는다. 지금 고른 프로필만 창마다 따로(sessionStorage).
- 직접 써보기: `live/data.js` 지어낸 작품(`NFD`), `live/common.js` 두 화면 공용 기능(전역 `NF`), `live/player.js` 재생기(진짜 `<video>`), `live/mob.js`·`live/pc.js` 배치(PC는 주소 `#/t/…`, `#/watch/…`), `live/panel.js` 제작 도구. 클래스는 `n-` 공용, `m-` 모바일, `w-` PC.
- 영상 `v/a~d`는 `tools/bake.sh`가 `tiktok/v`를 가로로 잘라 이어 붙인 64초 샘플. 화면에는 늘 '샘플 영상'이라고 적고 시간은 실제 길이로 보여 준다. 자막 글은 `NFD.CU`.
- 모션: `m/base.js` NX(포스터 `po`, 줄 `row`, 재생기 `player`, 눕힌 화면 `land`, PC 창 `win`·`VP`), `m/scenes.js` 01~05, `m/pc-parts.js` 06·07. 그림을 받은 뒤 `ios/app.js`를 켠다.

## LINE (`line/`)
- 모바일만. `index.html` 모션 앱(`m/base.js`), `live.html` 직접 써보기(`live.js`+`live.css`, 뼈대 `live/ui.js`). 사람·글·사진·스티커는 코드로 그린 샘플, 결제·송금·통화는 연습 화면이라고 적는다.

## 네이버웹툰 (`webtoon/`)
- 모바일만. `index.html` 모션 앱(`m.js`), `live.html` 직접 써보기(`live.js`, 공용 댓글 `live/cmt.js`). 작품·대사·컷 비율은 `data.js`(WTD·WTX·WTH), 그림은 `img/`(`w1` 표지, `a-w1` 큰 그림, `l-w1` 제목 글씨, `p7-3` 7묶음 3번 컷, `z0` 컷츠). 그림은 Pepper&Carrot(CC BY 4.0)이라 `CREDITS.txt`를 지우지 않는다. 작품은 모두 지어낸 것, 쿠키는 연습이라고 적는다. 아래 탭 순서(웹툰·추천완결·컷츠·MY·더보기)는 실제 앱을 직접 열어 확인하지 못한 추정이다.

## 네이버 블로그 (`blog/`)
- 모바일만. `index.html` 모션 앱(`m.js`), `live.html` 직접 써보기(`data.js` 처음 자료, `live.js` 피드·블로그·글·이웃·검색·소식·클립, `edit.js` 글쓰기·발행·클립 만들기, `mine.js` 통계·관리). 글은 칸(`bl`) 배열로 저장한다. 통계 숫자·상품·지도는 샘플이라고 적는다.

## 스레드 (`threads/`)
- 모바일만. `index.html` 모션 앱(`m.js`), `live.html` 직접 써보기(`data.js` 처음 자료, `live.js` 피드·글·답글·메뉴, `compose.js` 글쓰기, `more.js` 검색·프로필·활동·메시지·피드 관리·설정). 답글도 글 목록 `S.ps`에 함께 두고 `par`(윗글)로 잇는다. 이어 쓴 글은 `th:1`, 인용은 `qt`. CSS 이름은 `h-`로 시작한다(공용과 겹침 막기).

## 트위치 (`twitch/`)
- 모바일(`live.html`+`mob.js`+`live.css`)과 PC(`pc.html`+`pc.js`+`pc.css`)는 배치가 다르고 `edit-video-twitch` 한 칸에 같이 저장한다(두 창을 열어 두면 `storage`로 맞춤). `index.html`은 모션(`m.js`). 클래스는 공용·모바일 `t-`, PC `w-`.
- `scene.js` 샘플 방송 그림(TWS), `data.js` 지어낸 스트리머·카테고리·영상·클립·처음 상태(TWD), `common.js` 카드·재생기·동기화(TWB), `chat.js` 채팅·알림(TWC), `pay.js` 구독·선물·Bits 고르는 판(TWP), `full.js` 전체 화면과 그 위 채팅(TWF), `alert.js` 영상 위 후원·구독 알림(TWG), `show.css` 전체 화면·알림 모양, `view.js` 채널·찾아보기·검색·클립·스토리·대시보드·설정(TWK).
- 화면 옮기기는 `B.go.*`로만 한다(모바일은 겹쳐 뜨는 화면, PC는 주소 `#/c/…`). 영상 칸은 `B.cvs`, 새 채팅은 `B.cadd`. 다시보기 채팅은 `아이디~v`.
- 실제 게임·스트리머 이름과 트위치 이모트는 쓰지 않는다. 영상에는 '샘플 영상', 방송 시작·구독·Bits에는 '데모'라고 적는다. PC 시청 화면은 영상과 채팅이 늘 같이 보여야 한다.
- **채팅 메시지 하나는 언제나 독립된 `<p class="t-m">` 하나(이름 줄 `t-nl` + 글 줄 `t-mx`)다. 여러 메시지를 합치지 않는다(사용자 요청).** `B.cadd`가 줄을 세워 하나씩 붙이고, 맨 아래를 볼 때만 따라 내려간다.
- 재생기는 `.t-stg`(영상 + 채팅 상자 `.t-ovw` + 알림 `.t-al`) 묶음이다. 화면을 다시 그릴 때 `B.keepS`가 원래 묶음을 다시 끼우므로 영상·알림·전체 화면이 끊기지 않는다. 전체 화면은 `Z.fs`, 채팅 열림은 `S.ov.on`으로 따로 둔다. 폰에서는 눕혀 채우고(`#app.rot`), 글을 쓰는 동안만 바로 세우고(`typ`), 폰을 진짜로 눕히면 `body.lan`. PC는 문서 전체를 전체 화면으로 한다(그래야 메뉴가 위에 뜬다).
- 후원·구독은 꼭 `B.supp(채널, {k:'don'|'vid'|'bit'|'sub'|'re'|'gift',…})`로 보낸다. 채팅과 영상 알림(한 줄로 세움)에 같이 간다. **후원 알림 모양은 사용자가 준 화면 기준: 틀 없이 왼쪽에 그림 + 흰 글자(이름·금액만 청록), 영상 후원은 오른쪽 위 검은 틀 속 영상 + 아래 한 줄.** 카드·빛 효과로 되돌리지 않는다. 설정은 `S.al`(그림 `im`, 자리 `pos`·`vp`). 알림 소리는 `audio/files/`의 파일만 쓴다.

## 치지직 (`chzzk/`)
- `index.html` 모션 앱(`m.js` 도구 CZMO·01, `m1.js` 02·03, `m2.js` 04·05와 PC 창 06), `live.html` 모바일, `pc.html` PC. 저장 칸 `edit-video-chzzk`(모바일·PC 공유, `storage`로 맞춤), 모션 `edit-video-chzzk-m`. 클래스는 `z-` 공용·모바일, `w-` PC.
- **방송 장면 그림은 그리지 않는다(사용자 요청).** 방송 자리는 Z 마크만 있는 빈칸이고 사용자가 사진·영상을 넣는다. 트위치의 `scene.js`를 가져오지 않는다.
- `art.js` 로고·배지·치즈(CZA), `data.js` 지어낸 스트리머·경기·편성(CZD·`FRC`), `common.js` 카드·재생기(CZB), `chat.js` 채팅·금칙어·차단·랭킹(CZC), `pay.js` 후원·구독·알림(CZP), `view.js` 홈·채널·검색·클립(CZV), `match.js` 편성표·경기(CZM), `studio.js` 클립 만들기·스튜디오(CZS). 배치는 `mob.js`·`pc.js`에만. 화면 옮기기는 `B.go`.
- PC 시청 화면은 영상과 채팅이 늘 같이 보여야 한다. 방송 위 후원 알림은 `chat.js`의 `alrt`: 틀 없이 가운데 치즈 주머니 그림(`CZA.bag`, 사용자 그림 `dn-bag`으로 바꿀 수 있음) + `이름 님이 치즈 금액 후원!`, 영상 후원은 검은 틀 속 영상. 채팅 저장 열쇠는 `아이디`, 지난 방송 `아이디~v`, 경기 `아이디~m경기`.
- 구독 값은 확인된 4,900원·14,900원만 쓴다. 후원·구독·방송 시작에는 늘 '데모'·'연습용'이라고 적고, 방송에는 '샘플 방송'이라고 적는다. 스트리머·팀·게임은 모두 지어낸 것.
- 화면 기준은 앱스토어 공식 화면과 네이버 고객센터 캡처. PC 웹은 접속이 막혀 직접 열어 재지 못했다. 스튜디오·설정·알림 안쪽은 추정. 아래 탭은 사용자 요청대로 5개(홈·팔로잉·탐색·알림·프로필)이고, 실제 앱의 4개(홈·팔로잉·클립·탐색)는 제작 도구에서 고른다(`S.nb`).

## 유튜브 라이브·PC (`youtube/lv/`, `youtube/pc.*`)
- `live.html`(모바일)과 `pc.html`은 `live.js`와 `lv/`를 같이 쓰고 저장 칸 `edit-video-youtube-live`도 같다(`storage`로 맞춤). 배치만 `pc.js`·`pc.css`(주소 `#/live/…`, `#/lw/…`, `#/sl/…`, F2 제작 도구).
- `lv/data.js` 지어낸 방송(YLD: `h` 가로, `w` 세로), `chat.js` 채팅, `pay.js` Super Chat·스티커·멤버십, `watch.js` 일반 라이브·전체 화면, `feed.js` 모바일 쇼츠 라이브(위아래로 넘기기, 앞뒤 하나씩 미리 불러옴), `view.js` 라이브 홈·검색·채널·알림·동기화.
- **모바일에서 채팅을 보고 있을 때는 제목·채널·단추 줄을 숨기고 영상 바로 아래에 채팅만 둔다(사용자 요청).** 채팅을 닫으면 정보가 나온다. **쇼츠 라이브 채팅 글 뒤에는 도형을 깔지 않는다(사용자 요청).** 메시지 하나는 언제나 한 칸이다.
- 클래스는 `yl-`(공용)·`w-`(PC). 뼈대 `style.css`의 `nm`·`md`·`mr`·`lb`·`r` 같은 짧은 이름을 붙이면 모양이 깨진다.
- **Super Chat은 채팅에만 뜬다. 영상 위 알림을 다시 만들지 않는다(사용자 요청).**
- 게임·스포츠 방송은 그림을 그리지 않은 빈칸이고 사진·영상을 넣는 자리다. 후원 금액 단계·멤버십 값은 샘플이라고 적는다.

## 아프리카TV (`afreeca/`)
- `index.html` 모션 앱(`m.js` 도구 AFMO·01·02, `m1.js` 03~05, `m2.js` PC 창 06, 저장 칸 `edit-video-afreeca-m`), `live.html` 모바일, `pc.html` PC 웹. 직접 써보기는 다른 앱의 공용 부품을 쓰지 않는 빌드 없는 React 18 + htm(`lib/`)이고 저장 칸은 `edit-video-afreeca`(둘이 공유, `storage`로 맞춤). 로고·아이콘 경로는 모두 `paths.js`. 전역 `AF`.
- **SOOP 이름·로고·화면을 절대 섞지 않는다(사용자 요청). 언제나 아프리카TV.** 기준은 공식 소개서 PDF의 2014~2015년 화면(PC 홈·플레이어, iOS·안드로이드 목록). 2019년 아래 탭 세부는 추정이라 설정에서 옛 왼쪽 메뉴와 바꿀 수 있다.
- 자료는 `data/`(`bj.js`·`live.js`·`chat.js`·`balloon.js`·`vod.js`·`post.js`)에만, 내가 바꾼 것은 `store.js`의 `S`에만 둔다. `chat.js` 채팅·별풍선 효과, `player.js` 플레이어, `modal.js` 창, `pages.js` 둘이 같이 쓰는 화면, 배치는 `mobile.js`·`pc.js`. 화면 옮기기는 `AF.go`.
- 채팅 메시지 하나는 언제나 한 행. 별풍선은 모두 가상이고 '연습용'이라고 적는다. 네모난 칸과 빽빽한 목록이 기준이니 둥근 카드로 바꾸지 않는다. 클래스는 `a-` 공용, `m-` 모바일, `w-` PC.

## 배달의민족 (`baemin/`)
- 모바일만(PC 만들지 않음). `index.html` 모션(`m.js` 부품 BMX·01, `m2.js` 02~05), `live.html` 직접 써보기. 저장 칸 `edit-video-baemin`, 클래스는 `k-`.
- 화면 기준은 앱스토어 공식 화면(id378084485, 16.36.0): 흰 바탕, 밝은 민트 `#0cefd3`·`#0bd7be`(글은 검정), 보라 `#5f4bff`·`#4a1aff`, 장바구니 숫자 분홍, 왼쪽 사진 목록, 절취선 쿠폰, 지도 위에 판을 올린 배달 현황. **메인 홈·메뉴 상세·장바구니는 공개된 그림이 없어 그 모양에 맞춘 추정이다.** 서비스별 큰 카드가 있던 옛 홈으로 되돌리지 않는다.
- **B마트는 넣지 않는다(사용자 요청).** 장보기의 `mtb`는 지어낸 동네 슈퍼다.
- `live.css` 맨 위에서만 폰 틀을 아이폰 18 Pro(402×874)로 바꾼다. 공용 틀은 건드리지 않는다.
- `goods.js` 가게 35곳·메뉴·장보기 상품(BMG), `data.js` 메뉴 옵션·리뷰·처음 상태(BMD, 한그릇 할인 `m.hg`·정가 `m.p0`), `map.js` 샘플 지도와 배달 길(BMAP, 모션과 같이 씀), `common.js` 가게 칸·주소·쿠폰·목록(BMC), `home.js` 홈·한그릇·배민클럽, `shop.js`(가게·옵션·리뷰), `cart.js`(장바구니·주문서·주문 완료·배달 현황), `mart.js`, `gift.js`, `my.js`(찜·마이·알림·검색).
- 장바구니 `S.ct`는 가게 하나만 담는다. 담기는 꼭 `B.put`으로(다른 가게면 비울지 묻는다). 한그릇 메뉴만 담으면 최소주문금액이 없다(`B.nomin`). 배달되는 가게는 주소의 `z`와 가게 `ar`로 정한다.
- 주문 단계는 `B.tick`이 넘긴다(배달 5: 주문 접수·음식 준비 중·픽업 완료·배달 중·배달 완료, 픽업 5, 택배 5). 옛 여덟 단계 저장 값은 `S.v5`가 없을 때 한 번 옮긴다. 지도는 그림이라 '샘플 위치'라고 적고 실제 위치 추적처럼 쓰지 않는다. 결제는 늘 '데모'.
- 사진은 Open Images(CC BY 2.0) 실제 음식 사진, 메뉴마다 한 장. 바꾸면 `CREDITS.txt`도 고친다.

## 무신사 (`musinsa/`)
- 모바일만(PC 만들지 않음). `index.html` 모션(`m.js`), `live.html` 직접 써보기. 저장 칸 `edit-video-musinsa`, 클래스는 `m-`(공용과 겹치는 `big`→`bg2`, `g3`→`g30`, `ln`→`ln0`). 폰 틀은 `live.css` 위쪽에서만 402×874로 바꾼다.
- 화면 기준은 앱스토어 공식 화면(id1003139529, 4.101.0): 검은 머리 `#1b1c20` + 흰 검색 칸 + 콘텐츠·추천·랭킹·세일·발매, 바탕 `#f4f4f4`, 사진끼리 붙은 상품 칸과 그 아래 흰 글 칸, 네모 칩(고르면 검은 테두리). **옛 모양(흰 머리, 둥근 칩, 두 줄 스냅)으로 되돌리지 않는다.** 아래 탭 홈·브랜드·스냅·좋아요·마이는 사용자 요청 순서. 브랜드 탭·상세·장바구니·마이는 공개 그림이 없어 추정.
- `art.js` 로고(MSA, 모션과 같이 씀), `goods.js` 상품·스냅(MSG), `data.js` 브랜드·콘텐츠·처음 상태(MS), `extra.js` 스토어·발매·기획전·요약·FAQ, `common.js` 조각(MSC), `home.js` 홈 탭·스토어 판·라이브, `rank.js`(랭킹·검색), `brand.js`, `snap.js`, `item.js`(상세·후기·옵션), `cart.js`(장바구니·주문·배송), `my.js`, 모양은 `live.css`·`home.css`·`item.css`·`my.css`.
- 발매 예정 상품은 `MS.P`에 없고 `MS.by`에만 있다(목록·랭킹에서 빠지고 상세에서는 알림만). 목록은 `B.inf`로 이어 붙인다. AI 요약과 번역은 준비된 글이라 '샘플 글'이라고 적는다. 안쪽을 확인 못 한 서비스(앱테크·990딜·체험단 등)는 넣지 않는다.
- 사진은 실제 옷 사진(CC0)과 Open Images(CC BY 2.0)를 배경 지우고 연회색 5:6으로 맞춘 것. 상품마다 한 장씩, 다시 쓰지 않는다. 출처는 `CREDITS.txt`이고 사진을 바꾸면 같이 고친다. 브랜드 이름은 지어낸 것만.
- 가격은 정가 `pr`과 할인율 `dc`에서만 계산한다. 결제·배송은 늘 '데모'라고 적고 실제 카드 번호는 받지 않는다.

## 후루츠패밀리 (`fruits/`)
- 모바일만. 직접 써보기는 다른 앱의 부품을 쓰지 않는 빌드 없는 React 18 + htm(`lib/`). `index.html` 모션 앱(`m.js` 도구 FFMO·01·02, `m1.js` 03~05), `live.html` 직접 써보기. 로고·아이콘 경로는 둘이 같이 쓰는 `paths.js`. 저장 칸 `edit-video-fruits`, 전역 `FF`(`FF.T` 탭, `FF.P` 겹쳐 뜨는 화면, `FF.D` 창). 화면 옮기기는 `FF.go`·`FF.swap`·`FF.back`.
- 화면 기준은 앱스토어 공식 화면 6장(id1466193804, 9.33.0)과 fruitsfamily.com을 직접 연 것: 흰 바탕·검정, 3:4 사진에 좋아요 알약, 진한 브랜드명 + 회색 상품명, 당도(과일 %), 네고 제안 숫자판, 비슷한 상품 줄, 아래 채팅하기·구매하기. 아래 탭은 사용자 요청대로 홈·탐색·판매·좋아요·마이(실제 앱은 네 번째가 '거래'). OOTD·장바구니·결제·판매자 안쪽은 공개 그림이 없어 추정. **둥근 카드·그림자·색 장식을 더하지 않는다.**
- 자료: `data/items.js`(한 줄 = 상품), `data/sellers.js`(샵 7·개인 7), `data/posts.js`(OOTD·기획전·카테고리). 내가 바꾼 것은 `store.js`의 `S`에만. 화면은 `home`·`find`(탐색·검색·필터·브랜드)·`item`·`buy`·`sell`·`chat`·`my`·`ootd`.
- 사진은 Open Images(CC BY 2.0), 상품마다 한 장이고 상세의 2·3번째 칸은 같은 사진의 가까운 자리다. 실제 브랜드 이름은 사진에서 확인되는 것만 쓰고 가품·레플리카로 보이는 사진은 넣지 않는다. `o*`·`w*`는 얼굴이 안 나오게 자른 것. 바꾸면 `CREDITS.txt`도 고친다.
- 주문 단계는 결제 뒤 20초마다 넘어간다(`FF.stage`). 결제는 '데모', 수수료 3.5%는 '샘플 요율'이라고 적는다.

## 셋로그 (`setlog/`)
- `index.html` 모션, `live.html` 직접 써보기(모바일만). 저장 칸 `edit-video-setlog`. `scene.js`(SC)는 샘플 영상을 시간으로 그리는 장면 모음이라 모션과 직접 써보기가 같이 쓴다.
- 하루는 새벽 4시~다음 날 4시(`data.js`의 SLT). 하루로그는 저장하지 않고 `l.cl`에서 그때그때 만든다(`day.js`의 `slots`·`cells`·`frame`): 같은 시간 = 한 화면, 빠진 사람 = 검은 칸, 한 칸 2초. 화면의 `canvas[data-cv]`는 한 반복문이 모두 그린다.
- `cam.js` 촬영·올리기(카메라가 없으면 샘플 화면, `smp:1`로 표시), `room.js` 만들기·참여·초대·설정, `more.js` 크게 보기·알림·프로필, `lang.js` 영어. `card.js`는 카드 위 글·단추·스마일 얼굴(모션과 같이 씀).
- 로그방은 사용자가 준 실제 캡처를 따른다: 카드는 5px씩 떨어진 둥근 사각형, 6명까지 한 줄로 위아래, 가운데 넓은 시각과 한마디, 화면을 두르는 분홍 테두리, 위쪽 스마일 시간 점. 붙이거나 두 줄로 바꾸지 말 것. 홈·촬영 화면은 추정이다.

## 레딧 (`reddit/`)
- `index.html` 모션 앱(`m.js`, 04 묶음은 PC 창), `live.html` 모바일, `pc.html` PC. 저장 칸 `edit-video-reddit`(모바일·PC 공유, 같이 열어 두면 `storage` 이벤트로 맞춘다).
- 기능과 조각은 `common.js`(투표·커뮤니티·카드·피드·메뉴), `talk.js`(댓글·알림·검색·프로필·설정), `write.js`(글쓰기·임시저장)에만 고친다. 배치는 `mob.js`·`pc.js`. 화면 옮기기는 `B.go`. 투표는 `v`(1·0·-1) 하나로 두어 겹칠 수 없다. 댓글은 `p.cm` 한 줄 목록에 `par`로 잇는다. 클래스는 `r-` 공용, `w-` PC.

## 디시인사이드 (`dcinside/`)
- `index.html` 모션 앱(`m.js`, 05 묶음은 PC 창), `live.html` 모바일, `pc.html` PC. 저장 칸 `edit-video-dcinside`(모바일·PC 공유, 같이 열어 두면 `storage`로 맞춘다), 모션 `edit-video-dcinside-m`.
- `posts.js` 갤러리·손글(DCP), `data.js` 글·댓글 만들기와 처음 상태(DCD·`FRC`). 기능은 `common.js`(목록 표·로그인·차단·메모, `window.DB`), `view.js`(글·댓글·추천), `write.js`(글쓰기), `more.js`(순위·검색·갤로그·알림), `mine.js`(마이·설정·갤러리 만들기·관리)에만 고치고, 배치는 `mob.js`·`pc.js`(주소 `#/g/…`, F2 제작 도구). 화면 옮기기는 `B.go`.
- **글 목록은 언제나 표다(사용자 요청).** 카드 피드로 바꾸지 않는다. **디시콘은 사용자 요청으로 만들지 않는다.**
- **치수·색은 실제 사이트(m.dcinside.com, www·gall.dcinside.com)를 열어 잰 것이다.** 모바일은 모바일 웹 기준이라 아래 탭이 없고 남색 검색 줄(53)·파란 메뉴 줄(36)·제목 줄(44)·두 칸 표(제목·댓글 수, 줄 52)다. PC는 1160(본문 840 + 오른쪽 300), 메인은 1000(728 + 250), 표 줄 28. PC 글 보기만 사이트가 자동 접속을 막아 직접 못 열었고 공개된 CSS 값으로 맞췄다. 로고와 글 종류 그림은 `art.js`(DCAR)이고 모션도 같이 쓴다.
- 클래스는 `dc-` 공용, `w-` PC, `k-` 모바일 화면 종류. 하위 짧은 이름은 `z-`를 붙인다(뼈대의 `r`·`tx`·`bar`·`up` 등과 겹침 막기).
- 메모·차단은 내 저장 칸에만 두고 다른 사람 화면에 나오지 않게 한다. 로그인은 연습용이라 비밀번호를 받지 않는다. 사람·글·숫자는 모두 지어낸 샘플.
- 갤로그·알림·설정·관리 화면 안쪽은 로그인해야 보여서 대조하지 못한 추정이다. 자동 투표·디시콘·광고 자리는 넣지 않았다.

## 당근 (`daangn/`)
- 모바일만. PC 버전은 사용자가 만들지 말라고 했으니 추가하지 않는다. `index.html` 모션 앱, `live.html` 직접 써보기. 저장 칸 `edit-video-daangn`.
- 아이콘 `art.js`는 당근이 공개한 Seed Icon에서 옮긴 것(`icons/LICENSE`, `icons/NOTICE`를 같이 둔다). 로고는 `DGA.LG`에 새로 그림.
- 직접 써보기: `live/data.js` 지어낸 상품·이웃·가게(`DGD`), `live/app.js` 화면과 기능 전부, `live/app.css`(d-). 실제 위치 인증·송금은 되는 것처럼 쓰지 않는다. 저장 값에는 `arts`와 `tk`가 참이어야 새로 고침 뒤에도 남는다(core.js 조건).
- 모션: `m/base.js` DX(상품 줄 `item`, 상세 `det`, 판 `sheet`), `m/scenes.js` 01·02·04·05, `m/chat-parts.js` 03 채팅(`K.talk`)·06 부품.

## 커뮤니티: 더쿠·인스티즈·다음 카페 (`commu/`)
- 한 사이트 안에서 맨 위 메뉴로 셋을 고른다. `index.html` 모션 앱(`m.js` 도구 CMMO·01 더쿠, `m1.js` 02 인스티즈·03 다음 카페, `m2.js` 04 PC 창, 저장 칸 `edit-video-commu-m`), `live.html` 직접 써보기(PC·모바일 반응형, 900px에서 갈림), `phone.html` 휴대폰 크기로 보기.
- 직접 써보기는 빌드 없는 React 18 + htm(`lib/`), 저장 칸 `edit-video-commu`, 전역 `CM`. 글·게시판·카페 자료는 `data/`(한 줄 = 글)에만, 내가 바꾼 것은 `store.js`의 `S`에만. 공용 부품 `parts.js`(글쓰기·댓글 쓰기·찾기·쪽 번호·창), 화면은 `qoo.js`·`ins.js`·`daum.js`(`CM.X.이름`), 주소 `#/qoo/…`·`#/ins/…`·`#/daum/…`. 로고·아이콘은 `paths.js`(모션과 같이 씀).
- **셋의 디자인을 하나로 맞추지 않는다(사용자 요청).** 클래스는 `q-`·`i-`·`d-`로 나누고 바탕은 `base.css`.
- **더쿠 폰 화면은 사용자가 준 실제 캡처를 잰 것이다:** 남색 `#334c6b` 머리 42(네모 로고 + theqoo + 로그인 그림), 회색 바탕 `#e1e1e1`, `#71819c` 카테고리 띠 35, 밑줄 탭, 회색 공지 줄 40(검정·빨강·보라·회색 글), 제목 + `시각 | 조회 | 카테고리`(작성자 없음), 댓글 수 빨강, 댓글 띠(공유·별·목록), `1. 무명의 더쿠`, 새 댓글 확인하기. 비회원은 한 시간 안의 댓글을 못 읽는다. 추천·비추천은 사용자 요청으로 본문 아래에 둔 것. 첫 화면 게시판 칸과 PC 배치는 추정.
- 인스티즈와 다음 카페는 사이트를 직접 열어 잰 것(다음 카페 모바일 글 화면만 추정). 다음 카페는 카페마다 색·게시판 이름·공지가 다르고 카페 관리에서 바꾼다. 가입해야 글과 댓글을 쓴다.
- 글과 사람은 모두 지어낸 것. 쇼핑·영상·실시간 채팅·쪽지는 넣지 않는다(사용자 요청). 사진 출처는 `CREDITS.txt`.

## 안내 말풍선(토스트) 쓰지 않기
- "추가했어요", "복사했어요"처럼 잠깐 떴다 사라지는 말풍선은 모든 앱의 모션과 직접 써보기에서 뺐다. 새 앱에도 넣지 않는다. 직접 써보기에서 눌러도 안 되는 까닭만 `toast()`가 확인 창으로 보여 준다(`WHY`에 걸리는 문구만).

## 이미지 저장·멈춤
- 모션 앱: `ios/app.js`의 `SK`(멈춤·순간 고르기 막대)와 `shoot()`(지금 순간의 화면만 PNG, 폰 화면은 1179×2556, 부품은 투명 바탕). 직접 써보기: `ios/shot.js`가 `.panel`·`#tool` 맨 위에 단추를 넣고 페이지를 SVG로 베껴 화면 자리만 자른다. 새 live·pc 페이지에도 맨 끝에 불러온다.

## 구글 (`google/`)
- `index.html` 모션 앱, `live.html` 모바일, `pc.html` PC. 저장 칸 `edit-video-google`(모바일·PC 공유), 모션 `edit-video-google-m`.
- `art.js` 아이콘·로고(출처는 `icons/`), `live/data.js` 주제·사이트·이미지 자료(모두 지어낸 샘플, 주소는 .example), `live/common.js` 둘이 함께 쓰는 것, `live/mob.js`·`live/pc.js` 각 화면.
- 검색·AI·렌즈는 실제와 연결되어 있지 않으니 화면의 샘플 표시를 빼지 않는다.
- 모션은 `m/base.js`(GX) 위에 `scenes.js`(01~04), `pc-parts.js`(05·06).

## 스포티파이 (`spotify/`)
- `index.html` 모션 앱, `live.html` 모바일, `pc.html` PC(`window.SPW=1`). 저장 칸 `edit-video-spotify`(모바일·PC 공유), 모션 `edit-video-spotify-m`.
- `live/data.js` 노래·아티스트·플레이리스트 자료(모두 지어낸 샘플, 노래 번호는 `AL` 순서로 매겨지니 순서를 바꾸지 말 것), `live/player.js` 실제 재생과 기기 옮기기(BroadcastChannel), `live/common.js` 둘이 함께 쓰는 화면, `live/mob.js`·`live/pc.js` 각 화면.
- 소리는 `soundcloud/a`의 직접 만든 샘플 음원, 뮤직비디오는 `tiktok/v` 샘플 영상. 실제 노래를 넣지 않는다.
- 모션은 `m/base.js`(PX) 위에 `scenes.js`(01~04), `pc-parts.js`(05·06). 언제나 어두운 화면.

## 직접 써보기 공용 (`live/`, `phone/`)
- 모든 앱에 직접 써보기가 있다. 인스타·유튜브·네이버·카카오톡·X·페이스북·틴더·비리얼은 `앱/live.html`+`live.js`+`live.css`이고 뼈대는 `fromm/live/core.js` 위에 `live/ui.js`(전역 LV: `LV.app` 시작·아래 탭, `room` 대화방, `cms` 댓글, `story`, `reels`, `write`, `share`, `menu`, `sets`, 제작 도구 패널)·`live/ui.css`(l-)·`live/people.js`(가상 인물)·`live/icons.js`(Phosphor, MIT). 앱 파일은 `window.FRC={key,def,go(LV,FR,S,A)}` 하나.
- 화면의 글·사진은 '글자·사진 눌러서 고치기'로 모두 바뀐다(`S.tx[원래 글]`, 파일 `px-이름`). 그림은 꼭 `LV.im`이나 `data-p`로 그려야 바꿀 수 있다.
- 찾기 칸은 `LV.sbox(…,이름)`+`LV.qr(이름)`이고 결과는 `LV.app`의 `q:{이름}`이 그린다(입력칸을 다시 그리면 한글이 끊김).
- 아이폰 기능 15개(캘린더·전화·카메라·제어 센터·기기·Face ID·홈·iOS·아일랜드·키보드·지도·음악·메모·팝업·Safari)는 `phone/live.html?app=폴더이름` 하나로 연다. `phone/live.js` 잠금·홈·제어 센터·아일랜드·팝업·설정·메시지(OS), `phone/apps.js` 앱들(o- 등 짧은 접두사). 전화·카메라·위치는 흉내이고 화면에 적어 둔다.
- `fromm/live/style.css`의 짧은 클래스(cd·md·gy·dn·in1·in2 등)와 겹치지 않게 한다.
- 카카오톡 직접 써보기는 모션과 모습이 같아야 한다. 자리·크기·아이콘을 바꾸면 `kakao/base.js`·`screens.js`와 `kakao/live.css`·`live-icons.js`(모션 아이콘에서 뽑은 것)를 같이 바꾼다. 아래 탭의 쇼핑·더보기는 단추만 있고 화면이 없다(사용자 요청). 광고·AI·추천친구·채널·댓글 모아보기 줄은 넣지 않는다.
- 폰 키보드가 올라올 때 화면이 밀리지 않게 하는 일은 `ios/nozoom.js`가 한다(`body.mob`에서 `--vh`·`--vt`·`.kup`).
- 모션 페이지는 미리보기를 먼저 돌리고, 수정 칸 그림은 수정 탭이 열릴 때만 그린다(`fill()`). 열자마자 무거운 일을 넣지 않는다: 아이폰에서 미리보기가 빈칸이 된다.
