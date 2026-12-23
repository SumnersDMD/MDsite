(() => {
  document.body.insertAdjacentHTML("beforeend", `
    <button type="button" class="bill-button" aria-haspopup="dialog" aria-controls="bill-dialog">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="3"/>
        <path d="M2 10h20M6 15h5"/>
      </svg>
      Pay my bill
    </button>
    <dialog id="bill-dialog" aria-labelledby="bill-title" aria-describedby="bill-info">
      <h2 id="bill-title">Pay my bill</h2>
      <p id="bill-info">Please call or text Minden Dental at <a href="tel:+17757827705">(775) 782-7705</a> to request an invoice. As part of our HIPAA privacy practices, we’ll verify your identity over the phone. You'll then receive an invoice you can pay online.</p>
      <form method="dialog"><button class="btn btn-primary" type="submit">Close</button></form>
    </dialog>
  `);

  const button = document.querySelector(".bill-button");
  const dialog = document.getElementById("bill-dialog");
  button.addEventListener("click", () => dialog.showModal());

  // Cherry loads asynchronously and may replace its button when the calculator closes.
  const align = () => {
    const cherry = document.querySelector('[class*="floatingEstimator-floatingButton-"]');
    if (!cherry) return;
    const rect = cherry.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    button.style.right = Math.max(0, document.documentElement.clientWidth - rect.right) + "px";
    button.style.bottom = Math.max(0, window.innerHeight - rect.top + 10) + "px";
    button.style.minWidth = rect.width + "px";
  };
  new MutationObserver(align).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("resize", align);
  document.fonts.ready.then(align);
  align();
})();
