function toggleMenu(element) {
  element.classList.toggle("active");
}

function logout() {
  swal({
    title: "Are You Sure ?",
    text: "To Leave this Application ??",
    icon: "warning",
    buttons: true,
    dangerMode: true,
  })
    .then((willOut) => {
      if (willOut) {
        window.location.href = '/logout';
      } else {
        console.log('NaN')
      }
    });

}