/*
JQuery를 사용하여 다음 기능을 구현해보세요.

	1. 선반위의 캐릭터 이미지를 클릭하면 그 캐릭터의 이미지가 사라지게 만들어보세요.

	2. 총을 클릭하면 끝에서부터 캐릭터가 사라지게 만드세요.

	3. 돈을 클릭하면 돈은 사라지고 모든 인형이 다시 나오게 만드세요.
	!다시 총을 클릭하면 다시 끝에서부터 캐릭터가 사라져야 합니다.

	4. 총이 아닌 캐릭터 이미지를 클릭할때도 총이 변하게 해보세요.
	!인형을 클릭했다가 총을 클릭했을때 총이 변해야 합니다.

  	mousedown mouseup 이벤트 사용하면 됩니다.
*/

$(function () {
	var $dolls = $('.doll-row img');
	var $gun = $('.gun');
	var $moneyItems = $('.money li');

	function gunFireOn() {
	$gun.css({
		'background-position-y': '-250px',
		transform: 'translateY(2px)'
	});
	}

	function gunFireOff() {
	$gun.css({
		'background-position-y': '',
		transform: ''
	});
	}

	function hideDoll($doll) {
	if (!$doll.length || $doll.hasClass('shot')) {
		return;
	}

	$doll.stop(true, true).fadeTo(150, 0, function () {
		$(this).addClass('shot');
	});
}

	function visibleDolls() {
	return $dolls.not('.shot');
	}

	function resetDolls() {
	$dolls.each(function () {
		$(this)
		.stop(true, true)
		.removeClass('shot')
		.css('opacity', 1);
	});
	}

	$dolls
	.on('mousedown', gunFireOn)
	.on('mouseup mouseleave', gunFireOff)
	.on('click', function () {
		hideDoll($(this));
	});


	$gun
	.on('mousedown', gunFireOn)
	.on('mouseup mouseleave', gunFireOff)
	.on('click', function () {
		hideDoll(visibleDolls().last());
	});

	$moneyItems.on('click', function () {
	$(this).fadeOut(150);
	resetDolls();
	});
});

