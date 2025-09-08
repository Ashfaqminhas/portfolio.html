<script>
  // Mobile drawer
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');

  toggle?.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  drawer?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  // Active link highlighting (simple)
  const links = document.querySelectorAll('.nav__links a');
  const sections = [...document.querySelectorAll('main section')];

  const onScroll = () => {
    const y = scrollY + 120; // offset for sticky header
    const current = sections.findLast(s => s.offsetTop <= y);
    links.forEach(l => l.removeAttribute('aria-current'));
    const active = document.querySelector(`.nav__links a[href="#${current?.id}"]`);
    active?.setAttribute('aria-current','page');
  };

  document.addEventListener('scroll', onScroll, { passive: true });

  window.addEventListener('load', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    onScroll();
  });
</script>
