/* 비슷한 모션을 한 칸으로 묶고(K.join), 옛 id 를 새 자리로 잇고, 채팅방 배경 고르기를 붙임. 모든 모션 파일 다음에 불러옴 */
(function(){const J=(id,n,k,l)=>K.join('ka-'+id,n,['jn_'+k,'보여 줄 것'],l.map(e=>['ka-'+e[0],e[1]]));
J('friends-open','친구 목록',"fr",[['friends-open','목록 등장'],['friends-scroll','스크롤'],['friends-fold','묶음 접기·펼치기'],['friends-news','소식 탭 보기']]);
J('chats-edit','채팅방 고정·알림·밀기·메뉴','ce',[['chats-pin','고정·해제'],['chats-mute','알림 끄기·켜기'],['chats-swipe','옆으로 밀기'],['chats-menu','길게 누르기 메뉴'],['chats-leave','나가기']]);
J('room-scroll','지난 대화 보기','rs',[['room-scroll','위아래로 스크롤'],['room-new-arrive','보는 중 새 메시지 도착']]);
J('room-attach','더하기 버튼으로 고르기','ra',[['photo-pick','앨범에서 사진 고르기'],['voice-message','음성 녹음'],['attach-panel','판 열고 닫기']]);
J('media-view','사진·동영상 크게 보기','mv',[['photo-view','사진 넘겨 보기'],['video-play','동영상 재생'],['photo-save','사진 저장']]);
J('drawer','채팅방 서랍','dw',[['drawer-open','열기·닫기'],['drawer-media','사진·파일·링크 모아보기'],['group-members','대화상대 프로필 보기']]);
J('notice','공지','no',[['room-notice','펼치고 접기'],['group-notice-add','등록하기']]);
J('room-settings','채팅방 설정','st',[['room-settings','설정 화면'],['group-invite','대화상대 초대'],['group-join-leave','들어옴·나감 안내'],['group-manage','멤버 관리']]);
J('open-home','오픈채팅 목록','op',[['open-home','목록 열기'],['open-scroll','스크롤']]);
J('profile-view','프로필 보기','pv',[['profile-me','내 프로필 열기'],['profile-background','배경 넘기기'],['profile-photo','사진 크게 보기']]);
J('profile-edit','프로필 편집','pe',[['profile-photo-change','프로필 사진'],['profile-edit-name','이름·상태 메시지'],['profile-decorate','스티커 꾸미기'],['profile-music','음악'],['profile-dday','디데이']]);
J('profile-post','프로필 게시물','pp',[['profile-post','새로 올리기'],['profile-posts','올려 보기'],['profile-reaction','좋아요·댓글']]);
J('call-start','통화 걸기·받기·끝내기','cs',[['call-start','걸기'],['voice-answer','받기'],['call-end','끝내기'],['face-connect','페이스톡 연결']]);
J('voice','보이스톡 중','vc',[['voice-buttons','버튼 켜고 끄기'],['voice-record','통화 녹음'],['voice-record-play','녹음 듣기']]);
J('face','페이스톡 설정','fc',[['face-buttons','카메라·마이크·소리'],['face-minimize','작게 보기']]);
J('search','검색하기','sc',[['search-all','통합 검색'],['search-friend','친구 찾기'],['search-in-room','대화 안에서 찾기']]);
J('push','알림','pu',[['push-banner','위쪽 배너'],['push-lock','잠금 화면'],['push-open','눌러서 대화방으로'],['push-call','보이스톡 수신']]);
/* 합치거나 뺀 모션의 옛 id */
const M=K.MOVE,T=(k,l)=>l.split(' ').forEach(i=>M['ka-'+i]=k),t=o=>()=>['ka-room-talk',o||{}],ro=(k,o)=>t({talk:[Object.assign({id:'m1',k,w:0},o)]});
T(t(),'room-history room-send room-receive room-read room-burst room-date room-keyboard msg-reply photo-preview emoticon-send');T(t({rg:'g'}),'group-open group-mention');
M['ka-video-send']=ro('v');M['ka-file-send']=o=>ro('f',Object.assign({x:'회의 자료.pdf',sz:'2.4MB'},o.fs==='x'?{er:1}:{}))();M['ka-share-cards']=o=>ro(...(o.cd==='c'?['con',{x:'준호'}]:o.cd==='e'?['cal',{x:'파스타 먹는 날',dt:'12월 24일 (목) 오후 7:00',pl:'서울역 1번 출구'}]:['map',{x:'서울역 1번 출구'}]))();M['ka-group-vote']=ro('vo',{x:'저녁 메뉴 정하기',l:'파스타, 김치찌개'});
M['ka-msg-react']=o=>['ka-msg-hold',{bd:'y',rx:o.rx||''}];M['ka-msg-select']=()=>['ka-msg-delete',{dm:'s'}];M['ka-friends-hide-block']=o=>['ka-friends-menu',{mk:o.hb==='b'?'b':'h'}];T(()=>['ka-chats-open',{}],'chats-new-message chats-badge');M['ka-voice-timer']=()=>['ka-voice',{}];
/* 대화방이 나오는 모션에 배경 고르기 */
const B=['ka-room-','ka-msg-','ka-drawer','ka-notice','ka-photo-','ka-video-','ka-voice-message','ka-attach','ka-group-'];K.clips.forEach(c=>{if(c.f<3||c.f>5)return;const o=c.opts,add=l=>l.some(q=>q.k==='cbg')?l:l.concat([KK.bgOpt]);c.opts=add(o);const s=c.shown;c.shown=()=>add(s?s():o)});
})();
