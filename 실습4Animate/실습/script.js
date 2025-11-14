/*
	1. 페이지 방문시에 .gallery li 이미지 각각의 요소가 나타나게 만드세요.
	단! 순차적으로 나타나야 합니다.

	2. li.type-a에 마우스 올리면
	border값을 2로 변경하고 이미지의 opacity를 1로 만들어보세요.

	3. li.type-a에 마우스 떼면
	원래 상태로 만들어보세요.

	4. li.type-b에 마우스 올리면 이미지의 top값과 opacity값을 변경하고,
	li.type-b에 마우스 떼면 이미지를 원래 상태로 만들어보세요.

	5. li.type-c에 마우스 올리면 이미지가 올라오고 떼면 원래 사태로 만들어보세요.
	단! li.type-c안의 이미지는 각각 높이가 다릅니다. 이 점을 유의하여 작성해보세요.


*/

$('.gallery li').each(function(index){
	$(this).delay(index*300).animate({opacity:1}, 500);
});

$('.type-a').on('mouseenter', function(){
	$(this).css('border', '2px solid #333');
	$(this).children('img').stop().animate({opacity:1}, 300);
});
$('.type-a').on('mouseleave', function(){
	$(this).css('border', '2px solid transparent');
	$(this).children('img').stop().animate({opacity:0.7}, 300);
});
$('.type-b').on('mouseenter', function(){
	$(this).children('img').stop().animate({top:0, opacity:1}, 300);
});
$('.type-b').on('mouseleave', function(){
	$(this).children('img').stop().animate({top:20, opacity:0.7}, 300);
});
$('.type-c').on('mouseenter', function(){
	const imgHeight = $(this).children('img').height();
	$(this).children('img').stop().animate({bottom:0}, 300);
});
$('.type-c').on('mouseleave', function(){
	const imgHeight = $(this).children('img').height();
	$(this).children('img').stop().animate({bottom:-imgHeight}, 300);
});
