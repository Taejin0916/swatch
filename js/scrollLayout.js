$(function(){

  const $win = $(window),
        $all = $('#all-wrap'),
        $section = $all.find('[id ^= cont]'),
        $gnb = $all.find('.gnb');
  
  const $textBox = $section.find('.text-box'),
        $a = $gnb.children();

  let winHeight = $win.height(),
      sp = 1000,
      easing = ['easeOutExpo', 'easeOutBounce', 'easeOutElastic'];
  
  $section.height(winHeight);
      
  $win.resize(function(){
    winHeight = $(this).height()
    $section.height(winHeight);
  });

  $gnb.on('click', 'a', function(e){
    e.preventDefault();
    
    // 클릭된 앵커라면? 아래 코드 실행X
    if($(this).hasClass('on')) return

    $('html, body').stop().animate({
      scrollTop: winHeight * $(this).index()
    }, sp, easing[0])

    $textBox.hide().delay(500).fadeIn(sp);

  });

  //마우스휠(↑, ↓) 이벤트 플러그인
  $section.mousewheel(function(e, delta){
    e.preventDefault();

    let currentIndex = $(this).index(),
        firstIndex = 0,
        lastIndex = $section.length - 1;

    if (delta > 0 && currentIndex !== firstIndex ) {
    //위로 돌렸을 때 실행명령
    //이전에 있는 섹션의 탑 위치값
      let ezen = $(this).prev().offset().top 
    //스크롤바의 위치값 => 이전 섹션의 탑 위치값 
      $('html, body').stop().animate({
        scrollTop: ezen
      }, sp, easing[0]);

      $textBox.hide().delay(500).fadeIn(sp);

    } else if (delta < 0 && currentIndex !== lastIndex) {
    // 아래로 돌렸을 때 실행명령
      let daum = $(this).next().offset().top
      $('html, body').stop().animate({
        scrollTop: daum
      }, sp, easing[0]);

      $textBox.hide().delay(500).fadeIn(sp);
    }

  });

  //메뉴 활성
  $win.scroll(function(e){
    e.preventDefault();
    //스크롤바의 탑 위치 => 중간 위치를 기준으로 변경
    let top = $win.scrollTop() + winHeight / 2;

    for (let i = 0; i < $section.length; i++) {
      if (winHeight * i <= top && top < winHeight * (i + 1)) {
        // 모든 앵커의 클래스명 삭제
        $gnb.children().removeClass()
        // 참이되는 조건에 앵커에 클래스명 추가
        $gnb.find('a').eq(i).addClass('on')
      }
    }

  });

  //마우스 움직일 때 => 이미지 움직이기
  let $img = $section.children('img');
  
  $section.mousemove(function(e){
    let mouseX = e.pageX,
        mouseY = e.pageY;
    
    //봄
    $img.eq(0).css({
      left: 0 + mouseX/25,
      top: 0 - mouseY/50
    })
    $img.eq(1).css({
      right: 0 + mouseX/15,
      bottom: 0 - mouseY/30
    })

    //여름
    $img.eq(2).css({
      right: -200 - mouseX/35,
      bottom: -300 - mouseY/45
    })
    $img.eq(3).css({
      right: 150 + mouseX/50,
      bottom: -50 + mouseY/35
    })

    //가을
    $img.eq(4).css({
      left: 0 + mouseX/35,
      top: 0 + mouseY/45
    })
    $img.eq(5).css({
      right: -300 + mouseX/15,
      bottom: -300 + mouseY/25
    })

    //겨울
    $img.eq(6).css({
      left: 350 - mouseX/35,
      top: 100 - mouseY/50
    })
    $img.eq(7).css({
      right: 0 - mouseX/25,
      bottom: 100 - mouseY/35
    })

  });

  //(반복문) 앵커 글자 => h2 글자로
  
  /* for (let i = 0; i < $a.length; i++) {
    let msg = $a.eq(i).text();
    $section.eq(i).find('h2').text(msg);
  } */

  $a.each(function(i){
    let msg = $(this).text();
    $section.eq(i).find('h2').text(msg)
  })

  $textBox.hide().delay(500).fadeIn(sp);

});