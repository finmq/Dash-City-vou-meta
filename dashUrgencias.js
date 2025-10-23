// script.js
// Interatividade: troca de canais, inicialização de enquetes (polls) e votação local (localStorage)

document.addEventListener('DOMContentLoaded', () => {
  initChannelSwitch();
  initPolls();
});

/* -------------------------
   Canal: troca de conteúdo
   ------------------------- */
function initChannelSwitch(){
  const channels = document.querySelectorAll('.leftbar .channel');
  channels.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.leftbar .channel').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.dataset.target;
      document.querySelectorAll('.channel-content').forEach(cc => cc.classList.remove('active'));
      const el = document.getElementById(target);
      if(el) el.classList.add('active');
    });
  });
}

/* -------------------------
   Polls: criar interfaces e gerenciar votos
   ------------------------- */
function initPolls(){
  const pollContainers = document.querySelectorAll('.poll');

  pollContainers.forEach(container => {
    const raw = container.dataset.initial;
    let data;
    try { data = JSON.parse(raw); } catch(e){ data = { options: [] }; }

    // Clone data so we can mutate votes separately
    const options = data.options.map(o => ({ ...o }));

    const optionsWrapper = container.querySelector('.poll-options');
    const totalEl = container.querySelector('.total-votes');

    // Compute initial totals
    let totalVotes = options.reduce((s,o)=>s+ (o.votes||0), 0);
    if(totalEl) totalEl.textContent = totalVotes.toLocaleString();

    // Build option elements
    options.forEach((opt, idx) => {
      const optEl = document.createElement('div');
      optEl.className = 'poll-option';
      optEl.tabIndex = 0;
      optEl.dataset.index = idx;

      optEl.innerHTML = `
        <div style="display:flex;flex-direction:column;flex:1">
          <div class="option-label">${escapeHtml(opt.label)}</div>
          <div class="option-bar"><span style="width:0%"></span></div>
        </div>
        <div class="option-meta">${(opt.votes||0).toLocaleString()}</div>
      `;

      // Click to select option
      optEl.addEventListener('click', () => {
        // toggle selection highlight (visual)
        optionsWrapper.querySelectorAll('.poll-option').forEach(o=>o.classList.remove('selected'));
        optEl.classList.add('selected');
        // store index in container for when user clicks "Votar"
        container.dataset.selected = idx;
      });

      optionsWrapper.appendChild(optEl);
    });

    // update bars based on counts
    function renderBars(){
      const nodes = optionsWrapper.querySelectorAll('.poll-option');
      totalVotes = options.reduce((s,o)=>s + (o.votes||0), 0);
      nodes.forEach((node, i) => {
        const votes = options[i].votes || 0;
        const pct = totalVotes === 0 ? 0 : Math.round((votes/totalVotes) * 100);
        node.querySelector('.option-meta').textContent = votes.toLocaleString();
        node.querySelector('.option-bar > span').style.width = pct + '%';
      });
      if(totalEl) totalEl.textContent = totalVotes.toLocaleString();
    }

    // Check if user already voted (localStorage by poll id)
    const pollId = container.parentElement.closest('.poll') ? container.parentElement.closest('.poll').dataset.pollId : container.parentElement.dataset.pollId;
    // fallback if above approach fails:
    const pollIdentifier = container.closest('.chat-post')?.dataset.pollId || container.dataset.pollId || ('poll-' + Math.random().toString(36).slice(2,8));
    const storageKey = 'mativuna_vote_' + pollIdentifier;
    const previous = localStorage.getItem(storageKey);
    if(previous){
      // mark as voted and disable
      container.querySelector('.btn-vote').setAttribute('disabled','disabled');
      const selectedIndex = Number(previous);
      container.dataset.selected = selectedIndex;
    }

    // On vote click
    const voteBtn = container.querySelector('.btn-vote');
    if(voteBtn){
      voteBtn.addEventListener('click', () => {
        const selected = container.dataset.selected;
        if(selected === undefined){
          // if user didn't explicitly pick, pick the highest voted option by default
          let maxIdx = 0; let maxVotes = -1;
          options.forEach((o,i)=>{ if((o.votes||0) > maxVotes){ maxIdx=i; maxVotes=o.votes||0; }});
          container.dataset.selected = maxIdx;
        }
        const sel = Number(container.dataset.selected);
        // Respect single vote per user via localStorage
        if(localStorage.getItem(storageKey)) return disablePollUI(container);

        // increment chosen
        options[sel].votes = (options[sel].votes||0) + 1;
        // persist (simulate)
        localStorage.setItem(storageKey, String(sel));
        renderBars();
        disablePollUI(container);
      });
    }

    // disable after vote
    function disablePollUI(c){
      const btn = c.querySelector('.btn-vote');
      if(btn) btn.setAttribute('disabled','disabled');
      c.querySelectorAll('.poll-option').forEach(o => {
        o.style.cursor = 'default';
      });
      // visually mark chosen option (if any)
      const chosen = localStorage.getItem(storageKey);
      if(chosen !== null){
        const el = c.querySelector(`.poll-option[data-index="${chosen}"]`);
        if(el) el.classList.add('selected');
      }
    }

    // initial render
    renderBars();
    // if user already voted, ensure UI disabled
    if(localStorage.getItem(storageKey)) disablePollUI(container);
  });
}

/* -------------------------
   Helpers
   ------------------------- */
function escapeHtml(text){
  return (''+text).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}
