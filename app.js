const favMovie = "avator";
let guess = prompt("enter your movie name");
while((guess != favMovie) && (guess != "quit")){
    guess = prompt("wrong guess! please try again.");
}

if(guess == favMovie){
    console.log('congrats!!');
}
else{
    console.log('retry!');
}