/* 비슷한 모션을 한 칸으로 묶음(K.join). 모든 모션 파일 다음에 불러옴. 잘게 쪼개지 않기: 새 모션도 여기 묶음에 넣을 수 있는지 먼저 본다(사용자 요청) */
(function(){const J=(id,n,q,l)=>K.join('ig-'+id,n,q,l.map(e=>['ig-'+e[0],e[1]])),D=n=>['jn_'+n,'보여 줄 것'];
/* 홈·피드 */
J('feed','피드 열기·넘기기',D('feed'),[['feed-scroll','스크롤'],['feed-appear','피드 등장'],['launch','앱 실행·종료'],['feed-refresh','당겨서 새로고침']]);
J('post-view','게시물 보기',D('post'),[['post-carousel','사진 여러 장 넘기기'],['post-video','동영상 소리·멈춤'],['post-tags','사람 태그'],['post-caption','설명 더 보기'],['post-location','위치 누르기']]);
/* 스토리 */
J('story-view','스토리 보기',D('sv'),[['story-open','열기·닫기'],['story-tap','눌러서 다음·이전'],['story-swipe','다른 사람으로 넘기기'],['story-hold','길게 눌러 멈추기'],['story-auto','저절로 넘어가기']]);
J('story-act','스토리 반응',D('sa'),[['story-like','좋아요'],['story-reply','답장 보내기'],['story-react','빠른 이모지 반응'],['story-share','공유하기']]);
J('story-make','스토리 만들기',D('sm'),[['story-create','사진·동영상 넣기'],['story-text','글자 꾸미기'],['story-sticker','스티커'],['story-music','음악'],['story-close-friends','친한 친구에게만']]);
/* 릴스 */
J('reel-view','릴스 보기',D('rv'),[['reel-scroll','위로 넘기기'],['reel-enter','릴스 들어가기'],['reel-pause','멈추기·재생'],['reel-caption','설명 펼치기'],['reel-audio','음원 페이지']]);
J('reel-act','릴스 반응',D('ra'),[['reel-like','좋아요'],['reel-count','좋아요 수 빠르게 늘기'],['reel-actions','저장·리포스트·팔로우'],['reel-comments','댓글 판'],['reel-share','DM으로 보내기']]);
J('reel-make','릴스 만들기',D('rm'),[['reel-create','찍기'],['reel-edit','자르기·글자'],['reel-music','음악 구간']]);
/* 게시물 만들기 */
J('make-pick','사진 고르기',D('mp'),[['create-multi','여러 장 고르고 순서 바꾸기'],['create-open','새 게시물 화면 열기']]);
J('make-edit','사진 편집',D('me'),[['create-filter','필터'],['create-crop','비율·확대'],['create-adjust','밝기·대비·채도'],['create-before-after','편집 전후 비교']]);
J('make-info','글·태그·위치 넣기',D('mi'),[['create-caption','설명 쓰기'],['create-tag','사람 태그'],['create-location','위치'],['create-music','음악'],['create-audience','공개 대상·고급 설정']]);
J('make-post','게시하기',D('mo'),[['create-post','게시 → 업로드 → 완료'],['create-appear','피드에 나타남'],['create-discard','그만두기']]);
/* 댓글 */
J('cmt-open','댓글 창 열기·닫기',D('co'),[['comment-panel','댓글 판'],['post-comment','피드에서 댓글 버튼 누르기']]);
J('cmt-write','댓글 쓰기',D('cw'),[['comment-write','댓글'],['comment-reply','답글'],['comment-emoji','이모티콘·GIF']]);
J('cmt-act','댓글 반응·관리',D('ca'),[['comment-like','좋아요'],['comment-pin','고정'],['comment-delete','삭제'],['comment-sort','정렬'],['comment-report','신고·제한']]);
/* DM */
J('dm-lists','DM 목록',D('dl'),[['dm-list','목록 등장'],['dm-list-swipe','밀기·새 메시지 도착']]);
J('dm-attach','사진·음성 보내기',D('da'),[['dm-photo','사진·동영상 고르기'],['dm-voice','음성 녹음']]);
J('dm-press','메시지 답장·리액션·메뉴',D('dp'),[['dm-react','리액션'],['dm-reply','밀어서 답장'],['dm-menu','길게 눌러 메뉴']]);
J('dm-room','채팅방 정보·그룹',D('dr'),[['dm-info','채팅방 정보·프로필'],['dm-group','그룹 만들고 초대하기']]);
/* 프로필 */
J('pf-view','프로필 보기',D('pv'),[['profile-scroll','스크롤'],['profile-enter','들어가기'],['profile-tabs','탭 바꾸기'],['profile-grid-open','격자에서 게시물 열기'],['profile-photo','프로필 사진 크게'],['profile-bio','소개·링크'],['profile-lists','팔로워·팔로잉 목록']]);
J('pf-follow','팔로우',D('pf'),[['profile-follow','팔로우·팔로잉'],['profile-request','요청 승인·삭제']]);
J('pf-edit','프로필 편집',D('pe'),[['profile-edit','이름·사진 바꾸기'],['profile-highlight','하이라이트']]);
/* 검색·탐색 */
J('find','검색하기',D('fd'),[['search-type','검색어 입력'],['search-open','검색창 켜기·끄기'],['search-recent','최근 검색 지우기'],['search-results','결과 탭']]);
J('explore','탐색 화면',D('ex'),[['explore-scroll','격자 스크롤'],['explore-open','게시물 열기'],['tag-place','해시태그·장소'],['suggested','추천 계정']]);
/* 알림·설정 */
J('activity','활동 알림',D('ac'),[['activity-new','새 알림 도착'],['activity-list','목록 열기'],['activity-open','게시물로 이동'],['activity-group','묶인 알림 펼치기']]);
J('settings','설정',D('st'),[['settings-open','설정 열기'],['settings-privacy','비공개 계정'],['settings-block','차단·제한'],['settings-notify','알림 설정'],['settings-dark','다크 모드'],['settings-logout','로그아웃']]);
/* 교체용 부품 */
J('asset-hearts-all','하트',D('ah'),[['asset-heart','좋아요 하트'],['asset-big-heart','큰 하트'],['asset-hearts','떠오르는 하트들']]);
J('asset-bubble','말풍선',D('ab'),[['asset-comment','댓글'],['asset-dm-bubble','DM'],['asset-notification','활동 알림']]);
J('asset-story','스토리 부품',D('as'),[['asset-story-ring','스토리 링'],['asset-progress','진행 막대']]);
/* 순서: 자주 쓰는 것부터 */
const F=['ig-feed','ig-tab-swipe','ig-post-react','ig-post-view','ig-post-menu','ig-post-share'],C=K.clips,i=C.filter(c=>F.includes(c.id)).sort((a,b)=>F.indexOf(a.id)-F.indexOf(b.id));i.forEach(c=>C.splice(C.indexOf(c),1));C.unshift(...i);
})();
