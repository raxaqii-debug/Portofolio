  // Typed "whoami" response in the hero terminal
  const typedLine = document.getElementById('typedLine');
  const text = "A developer who likes turning ideas into working software.";
  let i = 0;
  function type(){
    if(i <= text.length){
      typedLine.innerHTML = text.slice(0, i) + '<span class="cursor"></span>';
      i++;
      setTimeout(type, 28);
    }
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedLine.textContent = text;
  } else {
    type();
  }

  // Contact form — placeholder handler (no backend wired up yet)
  function handleSubmit(e){
    e.preventDefault();
    alert("This form is a placeholder — connect it to a service like Formspree, or your own backend, to actually receive messages.");
    return false;
  }
