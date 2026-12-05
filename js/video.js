var video;

window.addEventListener("load", function() {
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;

	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	});

	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate *= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate /= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 >= video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location is " + video.currentTime);
	});
	const muteButton = document.querySelector("#mute")
	muteButton.addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			muteButton.innerHTML = "Mute";
		} else {
			video.muted = true;
			muteButton.innerHTML = "Unmute";
		}
	});

	const volumeSlider = document.querySelector("#slider");
	volumeSlider.addEventListener("input", function() {
		video.volume = volumeSlider.value / 100;
		document.querySelector("#volume").innerHTML = volumeSlider.value + "%";
	});

	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});


