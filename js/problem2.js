//Complete the code for the following function
//Display text for 400 level courses
const displayText400 = () => {
  const courses = document.getElementsByClassName("400level");

  for (let i = 0; i < courses.length; i++) {
    console.log(courses[i].textContent);
  }
};
displayText400();

function yellowP() {
  const pee = document.getElementsByTagName("p");

  for (let i=0; i < pee.length; i++) {
    pee[i].style.fontWeight = "bold";
    pee[i].style.backgroundColor = "yellow";   // make p yellow
  }
}
yellowP();

function addLink() {

  const linksNode = document.querySelectorAll("#links li");
  const emptyBullet = linksNode[1];
  emptyBullet.innerHTML = '<a href="https://www.csulb.edu/college-of-business">College of Business</a>';

}
addLink();