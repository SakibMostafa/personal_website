(() => {
  'use strict';

  document.documentElement.classList.add('has-js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sectionNavLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  if (sectionNavLinks.length && 'IntersectionObserver' in window) {
    const sectionLinkMap = new Map(
      sectionNavLinks.map((link) => [document.querySelector(link.getAttribute('href')), link]).filter(([section]) => section)
    );
    const visibleSections = new Map();
    const setCurrentSection = () => {
      const current = [...visibleSections.entries()]
        .filter(([, visible]) => visible)
        .map(([section]) => section)
        .sort((a, b) => Math.abs(a.getBoundingClientRect().top - 120) - Math.abs(b.getBoundingClientRect().top - 120))[0];
      sectionNavLinks.forEach((link) => {
        const isCurrent = sectionLinkMap.get(current) === link;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
      setCurrentSection();
    }, { rootMargin: '-15% 0px -68% 0px', threshold: 0 });
    sectionLinkMap.forEach((link, section) => sectionObserver.observe(section));
  }

  const collaboratorExplorer = document.querySelector('[data-collab-explorer]');
  if (collaboratorExplorer) {
    const collaboratorTree = {
      id: 'world',
      label: 'All regions',
      context: 'All collaborators',
      children: [
        {
          id: 'usa',
          label: 'United States',
          meta: 'Current biomedical AI collaborations',
          children: [
            {
              id: 'stanford',
              label: 'Stanford',
              place: 'Stanford, California',
              note: 'Current collaborators represented across Dynomap, scVision, knowledge-graph learning, cancer AI, and related biomedical projects.',
              people: [
                ['Md Tauhidul Islam', 'Radiation Oncology'],
                ['Lei Xing', 'Radiation Oncology'],
                ['James Zou', 'Biomedical Data Science'],
                ['Ash A. Alizadeh', 'Medicine · Oncology'],
                ['Maximilian Diehn', 'Radiation Oncology'],
                ['Tarik F. Massoud', 'Neuroradiology'],
                ['Ehsan Adeli', 'Psychiatry and Behavioral Sciences'],
                ['Jiajun Wu', 'Computer Science'],
                ['Joseph Liao', 'Urology'],
                ['Ridvan Yesiloglu', 'scVision collaborator'],
                ['Yuming Jiang', 'Dynomap collaborator'],
                ['Ariana Rahman', 'GenoRefine collaborator'],
                ['Ucchwas Talukder Utsha', 'Jeus and BioGlyph collaborator'],
                ['Md Atik Ahamed', 'MolCrew collaborator'],
                ['Anusha Kalbasi', 'BioNetFM collaborator']
              ]
            },
            {
              id: 'us-academic',
              label: 'U.S. academic network',
              place: 'United States',
              note: 'Collaborations represented in plant genomics and computational biology publications.',
              people: [
                ['Murukarthick Jayakodi', 'Plant genomics · Texas A&M University']
              ]
            },
            {
              id: 'us-industry',
              label: 'U.S. industry',
              place: 'United States',
              note: 'Selected industrial research relationships.',
              people: [
                ['William Van Der Camp', 'Google']
              ]
            }
          ]
        },
        {
          id: 'canada',
          label: 'Canada',
          meta: 'Academic, government, and translational research',
          children: [
            {
              id: 'saskatchewan',
              label: 'Saskatchewan',
              place: 'Saskatoon, Saskatchewan',
              note: 'Longstanding collaborations in explainable AI, plant phenotyping, genomics, and network-based biomedical learning.',
              people: [
                ['FangXiang Wu', 'University of Saskatchewan'],
                ['Debajyoti Mondal', 'University of Saskatchewan'],
                ['Ian Stavness', 'University of Saskatchewan'],
                ['Leon Kochian', 'University of Saskatchewan'],
                ['Julita Vassileva', 'University of Saskatchewan'],
                ['Amin Elshorbagy', 'University of Saskatchewan'],
                ['Karim Panjvani', 'Plant phenotyping collaborator']
              ]
            },
            {
              id: 'nrc-gifs',
              label: 'NRC & GIFS',
              place: 'Saskatoon, Saskatchewan',
              note: 'Government and institute collaborations in crop genomics and computational phenotyping.',
              people: [
                ['Sateesh Kagale', 'National Research Council Canada'],
                ['Pankaj Bhowmik', 'National Research Council Canada'],
                ['David Konkin', 'Global Institute for Food Security'],
                ['Sampath Perumal', 'Global Institute for Food Security']
              ]
            },
            {
              id: 'manitoba',
              label: 'Manitoba',
              place: 'Winnipeg, Manitoba',
              note: 'Collaborations in plant imaging, model interpretation, and scientific instrumentation.',
              people: [
                ['Christopher Henry', 'University of Manitoba'],
                ['Christopher Bidinosti', 'University of Manitoba'],
                ['Michael Alexander Beck', 'University of Manitoba']
              ]
            },
            {
              id: 'calgary',
              label: 'Calgary',
              place: 'Calgary, Alberta',
              note: 'Plant science and computational biology collaborations.',
              people: [
                ['Marcus Samuel', 'University of Calgary'],
                ['Muhammad Jamshed', 'University of Calgary']
              ]
            },
            {
              id: 'canada-applied',
              label: 'Applied research',
              place: 'Canada',
              note: 'Agriculture, translational research, and Canadian technology collaborations.',
              people: [
                ['Raju Soolanayakanahally', 'Agriculture and Agri-Food Canada'],
                ['Jarin Tasnim', 'Calian AT']
              ]
            }
          ]
        },
        {
          id: 'international',
          label: 'International',
          meta: 'Plant genomics and computational biology',
          children: [
            {
              id: 'bangladesh',
              label: 'Bangladesh',
              place: 'Dhaka, Bangladesh',
              note: 'Academic collaboration in biomedical engineering and artificial intelligence.',
              people: [
                ['Taufiq Hasan', 'Biomedical Engineering · BUET']
              ]
            },
            {
              id: 'australia',
              label: 'Australia',
              place: 'Perth, Australia',
              note: 'International collaboration in crop genomics and biological data science.',
              people: [
                ['Rajeev Varshney', 'Murdoch University']
              ]
            },
            {
              id: 'uk-europe',
              label: 'United Kingdom & Europe',
              place: 'United Kingdom · Spain',
              note: 'Collaborations in plant genomics, population genetics, and computational biology.',
              people: [
                ['Sanu Arora', 'John Innes Centre'],
                ['Laura Botigué', 'CRAG · Barcelona']
              ]
            },
            {
              id: 'global-industry',
              label: 'Global industry',
              place: 'International',
              note: 'Selected cross-sector relationships in genomics and biological data platforms.',
              people: [
                ['Marin Pecar', 'NRGene']
              ]
            }
          ]
        }
      ]
    };

    const breadcrumb = collaboratorExplorer.querySelector('[data-collab-breadcrumb]');
    const backButton = collaboratorExplorer.querySelector('[data-collab-back]');
    const stage = collaboratorExplorer.querySelector('[data-collab-stage]');
    const lines = collaboratorExplorer.querySelector('[data-collab-lines]');
    const nodes = collaboratorExplorer.querySelector('[data-collab-nodes]');
    const hub = collaboratorExplorer.querySelector('.collab-hub');
    const context = collaboratorExplorer.querySelector('[data-collab-context]');
    const summary = collaboratorExplorer.querySelector('[data-collab-summary]');
    const detail = collaboratorExplorer.querySelector('[data-collab-detail]');
    const detailClose = collaboratorExplorer.querySelector('[data-collab-detail-close]');
    const detailKicker = collaboratorExplorer.querySelector('[data-collab-detail-kicker]');
    const detailTitle = collaboratorExplorer.querySelector('[data-collab-detail-title]');
    const detailPlace = collaboratorExplorer.querySelector('[data-collab-detail-place]');
    const detailPeople = collaboratorExplorer.querySelector('[data-collab-detail-people]');
    const detailNote = collaboratorExplorer.querySelector('[data-collab-detail-note]');
    const path = [collaboratorTree];

    const countPeople = (node) => {
      if (node.people) return node.people.length;
      return (node.children || []).reduce((total, child) => total + countPeople(child), 0);
    };

    const closeDetail = () => {
      detail.hidden = true;
      nodes.querySelectorAll('.is-selected').forEach((node) => node.classList.remove('is-selected'));
    };

    const showDetail = (item, button) => {
      detailKicker.textContent = 'Collaborator group';
      detailTitle.textContent = item.label;
      detailPlace.textContent = item.place || '';
      detailPeople.replaceChildren();
      item.people.forEach(([name, role]) => {
        const person = document.createElement('li');
        const personName = document.createElement('span');
        const personRole = document.createElement('small');
        personName.textContent = name;
        personRole.textContent = role;
        person.append(personName, personRole);
        detailPeople.append(person);
      });
      detailNote.textContent = item.note || '';
      nodes.querySelectorAll('.is-selected').forEach((node) => node.classList.remove('is-selected'));
      button.classList.add('is-selected');
      detail.hidden = false;
    };

    const positionNodes = () => {
      const buttons = [...nodes.querySelectorAll('.collab-map-node')];
      if (!buttons.length || window.matchMedia('(max-width: 700px)').matches) return;

      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const compact = collaboratorExplorer.classList.contains('collab-explorer--compact');
      const edgeX = compact ? 22 : 28;
      const edgeY = compact ? 20 : 24;
      const angles = buttons.map((_, index) => (-90 + (360 / buttons.length) * index) * Math.PI / 180);
      const nodeSizes = buttons.map((button) => ({ width: button.offsetWidth, height: button.offsetHeight }));
      const hubSize = { width: hub.offsetWidth, height: hub.offsetHeight };

      const boundaryDistance = (size, cosine, sine) => Math.min(
        Math.abs(cosine) > 0.0001 ? size.width / 2 / Math.abs(cosine) : Number.POSITIVE_INFINITY,
        Math.abs(sine) > 0.0001 ? size.height / 2 / Math.abs(sine) : Number.POSITIVE_INFINITY
      );

      const geometryForArm = (armLength) => {
        const points = angles.map((angle, index) => {
          const cosine = Math.cos(angle);
          const sine = Math.sin(angle);
          const radius = boundaryDistance(hubSize, cosine, sine)
            + boundaryDistance(nodeSizes[index], cosine, sine)
            + armLength;
          return { x: cosine * radius, y: sine * radius };
        });
        const minX = Math.min(-hubSize.width / 2, ...points.map((point, index) => point.x - nodeSizes[index].width / 2));
        const maxX = Math.max(hubSize.width / 2, ...points.map((point, index) => point.x + nodeSizes[index].width / 2));
        const minY = Math.min(-hubSize.height / 2, ...points.map((point, index) => point.y - nodeSizes[index].height / 2));
        const maxY = Math.max(hubSize.height / 2, ...points.map((point, index) => point.y + nodeSizes[index].height / 2));
        return { points, minX, maxX, minY, maxY };
      };

      let lowerArm = 0;
      let upperArm = compact ? 220 : 260;
      for (let iteration = 0; iteration < 24; iteration += 1) {
        const candidateArm = (lowerArm + upperArm) / 2;
        const candidate = geometryForArm(candidateArm);
        const fitsWidth = candidate.maxX - candidate.minX <= stageWidth - edgeX * 2;
        const fitsHeight = candidate.maxY - candidate.minY <= stageHeight - edgeY * 2;
        if (fitsWidth && fitsHeight) lowerArm = candidateArm;
        else upperArm = candidateArm;
      }

      const layout = geometryForArm(lowerArm);
      const originX = stageWidth / 2 - (layout.minX + layout.maxX) / 2;
      const originY = stageHeight / 2 - (layout.minY + layout.maxY) / 2;

      hub.style.left = `${originX}px`;
      hub.style.top = `${originY}px`;
      buttons.forEach((button, index) => {
        button.style.left = `${originX + layout.points[index].x}px`;
        button.style.top = `${originY + layout.points[index].y}px`;
      });
    };

    const drawLines = () => {
      lines.replaceChildren();
      if (window.matchMedia('(max-width: 700px)').matches) return;
      const stageRect = stage.getBoundingClientRect();
      const hubRect = hub.getBoundingClientRect();
      const originX = hubRect.left - stageRect.left + hubRect.width / 2;
      const originY = hubRect.top - stageRect.top + hubRect.height / 2;
      nodes.querySelectorAll('.collab-map-node').forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        const targetX = nodeRect.left - stageRect.left + nodeRect.width / 2;
        const targetY = nodeRect.top - stageRect.top + nodeRect.height / 2;
        const dx = targetX - originX;
        const dy = targetY - originY;
        const edge = document.createElement('i');
        edge.className = 'collab-edge';
        edge.style.left = `${originX}px`;
        edge.style.top = `${originY}px`;
        edge.style.width = `${Math.hypot(dx, dy)}px`;
        edge.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        lines.append(edge);
      });
    };

    const renderBreadcrumb = () => {
      breadcrumb.replaceChildren();
      path.forEach((item, index) => {
        if (index) {
          const separator = document.createElement('span');
          separator.className = 'collab-breadcrumb-sep';
          separator.textContent = '/';
          breadcrumb.append(separator);
        }
        const crumb = document.createElement('button');
        crumb.type = 'button';
        crumb.textContent = item.label;
        if (index === path.length - 1) crumb.setAttribute('aria-current', 'page');
        else crumb.addEventListener('click', () => {
          path.splice(index + 1);
          render();
        });
        breadcrumb.append(crumb);
      });
    };

    const render = () => {
      const current = path[path.length - 1];
      const items = [...(current.children || [])];
      if (current.id === 'world') {
        const regionOrder = { canada: 0, usa: 1, international: 2 };
        items.sort((left, right) => regionOrder[left.id] - regionOrder[right.id]);
      }
      closeDetail();
      renderBreadcrumb();
      backButton.disabled = path.length === 1;
      context.textContent = current.context || current.label;
      summary.textContent = `${items.length} ${path.length === 1 ? 'regions' : 'groups'} · ${countPeople(current)} named collaborators`;
      stage.classList.add('is-switching');

      window.setTimeout(() => {
        nodes.replaceChildren();
        items.forEach((item, index) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `collab-map-node collab-map-node--${item.children ? 'branch' : 'leaf'}`;
          button.dataset.index = String(index);
          button.setAttribute('aria-label', item.children ? `Open ${item.label}` : `View collaborators in ${item.label}`);

          const type = document.createElement('span');
          type.className = 'collab-node-type';
          type.textContent = item.children ? 'Region' : 'Collaborator group';
          const title = document.createElement('strong');
          title.textContent = item.label;
          const meta = document.createElement('span');
          meta.className = 'collab-node-meta';
          meta.textContent = item.meta || `${item.people.length} named collaborator${item.people.length === 1 ? '' : 's'}`;
          const action = document.createElement('span');
          action.className = 'collab-node-action';
          action.textContent = item.children ? `Open ${item.children.length} groups →` : 'View people +';
          button.append(type, title, meta, action);
          button.addEventListener('click', () => {
            if (item.children) {
              path.push(item);
              render();
            } else showDetail(item, button);
          });
          nodes.append(button);
        });

        positionNodes();
        stage.classList.remove('is-switching');
        window.requestAnimationFrame(drawLines);
      }, reduceMotion ? 0 : 150);
    };

    backButton.addEventListener('click', () => {
      if (path.length > 1) {
        path.pop();
        render();
      }
    });
    detailClose.addEventListener('click', closeDetail);
    nodes.addEventListener('keydown', (event) => {
      const buttons = [...nodes.querySelectorAll('.collab-map-node')];
      const currentIndex = buttons.indexOf(document.activeElement);
      if (currentIndex < 0) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        buttons[(currentIndex + 1) % buttons.length].focus();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        buttons[(currentIndex - 1 + buttons.length) % buttons.length].focus();
      }
    });
    collaboratorExplorer.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!detail.hidden) closeDetail();
      else if (path.length > 1) {
        path.pop();
        render();
      }
    });
    window.addEventListener('resize', () => {
      positionNodes();
      drawLines();
    }, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        positionNodes();
        drawLines();
      });
    }
    render();
  }

  const scrollToCurrentHash = () => {
    if (!window.location.hash) return;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(targetId);
    if (!target) return;
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const nav = document.querySelector('.nav');
    root.style.scrollBehavior = 'auto';
    const top = target.getBoundingClientRect().top + window.scrollY; const sticky = nav && getComputedStyle(nav.parentElement).position === "sticky";
    window.scrollTo(0, Math.max(0, top - (sticky ? nav.offsetHeight : 0) - (targetId === 'presentations' ? 24 : 0)));
    window.requestAnimationFrame(() => { root.style.scrollBehavior = previousBehavior; });
  };

  scrollToCurrentHash();
  if (document.readyState !== 'complete') {
    window.addEventListener('load', () => {
      scrollToCurrentHash();
      window.setTimeout(scrollToCurrentHash, 180);
    }, { once: true });
  }
  window.addEventListener('hashchange', scrollToCurrentHash);

  document.querySelectorAll('a[href^="#"], a[href*="index.html#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if (nav) nav.classList.remove('is-open');
    });
  });
})();
