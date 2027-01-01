// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Research publications and preprints.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Selected research and technical work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-updates",
          title: "updates",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "dropdown-blog",
              title: "blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "dropdown-misc",
              title: "misc",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/misc/";
              },
            },{id: "books-allegiant",
          title: 'Allegiant',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/allegiant/";
            },},{id: "books-catching-fire",
          title: 'Catching Fire',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/catching_fire/";
            },},{id: "books-city-of-ashes",
          title: 'City of Ashes',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_ashes/";
            },},{id: "books-city-of-bones",
          title: 'City of Bones',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_bones/";
            },},{id: "books-city-of-fallen-angels",
          title: 'City of Fallen Angels',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_fallen_angels/";
            },},{id: "books-city-of-glass",
          title: 'City of Glass',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_glass/";
            },},{id: "books-city-of-heavenly-fire",
          title: 'City of Heavenly Fire',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_heavenly_fire/";
            },},{id: "books-city-of-lost-souls",
          title: 'City of Lost Souls',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/city_of_lost_souls/";
            },},{id: "books-the-death-cure",
          title: 'The Death Cure',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/death_cure/";
            },},{id: "books-divergent",
          title: 'Divergent',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/divergent/";
            },},{id: "books-fahrenheit-451",
          title: 'Fahrenheit 451',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/fahrenheit_451/";
            },},{id: "books-the-hunger-games",
          title: 'The Hunger Games',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/hunger_games/";
            },},{id: "books-insurgent",
          title: 'Insurgent',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/insurgent/";
            },},{id: "books-looking-for-alaska",
          title: 'Looking for Alaska',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/looking_for_alaska/";
            },},{id: "books-the-maze-runner",
          title: 'The Maze Runner',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/maze_runner/";
            },},{id: "books-mockingjay",
          title: 'Mockingjay',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mockingjay/";
            },},{id: "books-paper-towns",
          title: 'Paper Towns',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/paper_towns/";
            },},{id: "books-pride-and-prejudice",
          title: 'Pride and Prejudice',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/pride_and_prejudice/";
            },},{id: "books-the-scorch-trials",
          title: 'The Scorch Trials',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/scorch_trials/";
            },},{id: "books-to-kill-a-mockingbird",
          title: 'To Kill a Mockingbird',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/to_kill_a_mockingbird/";
            },},{id: "books-veronika-decides-to-die",
          title: 'Veronika Decides to Die',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/veronika_decides_to_die/";
            },},{id: "books-wuthering-heights",
          title: 'Wuthering Heights',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/wuthering_heights/";
            },},{id: "news-our-preprint-on-representation-aware-unlearning-via-activation-signatures-is-now-available-on-arxiv",
          title: 'Our preprint on representation-aware unlearning via activation signatures is now available on arXiv....',
          description: "",
          section: "News",},{id: "news-team-hypercite-was-named-champion-at-the-bracu-cse471-project-showcase-read-brac-university-s-announcement",
          title: 'Team HyperCite was named Champion at the BRACU CSE471 Project Showcase. Read BRAC...',
          description: "",
          section: "News",},{id: "news-i-joined-the-department-of-computer-science-and-engineering-at-brac-university-as-an-adjunct-lecturer",
          title: 'I joined the Department of Computer Science and Engineering at BRAC University as...',
          description: "",
          section: "News",},{id: "news-our-paper-representation-aware-unlearning-via-activation-signatures-from-suppression-to-entity-signature-attenuation-was-accepted-to-findings-of-emnlp-2026-read-the-published-paper",
          title: 'Our paper, “Representation-Aware Unlearning via Activation Signatures: From Suppression to Entity-Signature Attenuation,” was...',
          description: "",
          section: "News",},{id: "news-our-paper-same-sink-different-plumbing-reproducing-and-refining-the-mechanism-of-attention-sinks-was-accepted-to-the-blackboxnlp-2026-reproducibility-special-track-read-the-published-paper",
          title: 'Our paper, “Same Sink, Different Plumbing: Reproducing and Refining the Mechanism of Attention...',
          description: "",
          section: "News",},{id: "news-received-the-vice-chancellor-s-gold-medal-at-brac-university-s-18th-convocation-for-academic-excellence-in-b-sc-in-computer-science-and-engineering-in-a-graduating-cohort-of-875-cse-students-read-brac-university-s-convocation-report",
          title: 'Received the Vice-Chancellor’s Gold Medal at BRAC University’s 18th Convocation for academic excellence...',
          description: "",
          section: "News",},{id: "projects-dsdm-knowledge-editing-experiments",
          title: 'DSDM Knowledge-Editing Experiments',
          description: "Experimental infrastructure for DSDM-based replacement and knowledge editing, including ROME-aligned evaluation, consecutive editing, bounded sweeps, and reproducible experiment tooling.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dsdm-knowledge-editing/";
            },},{id: "projects-hypercite",
          title: 'HyperCite',
          description: "Research-assistance platform combining hybrid retrieval, cross-paper evidence diversification, and excerpt-anchored citations for verifiable literature-grounded answers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hypercite/";
            },},{id: "projects-ld-aware-genomic-prediction",
          title: 'LD-Aware Genomic Prediction',
          description: "EBMGP-style genomic prediction study evaluating LD-aware SNP representations, pooling strategies, and classical baselines across three species and eleven traits.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ld-aware-genomic-prediction/";
            },},{id: "projects-minivsfs",
          title: 'MiniVSFS',
          description: "C implementation of a simplified inode-based filesystem image builder and updater, covering superblocks, allocation bitmaps, inode tables, and directory entries.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/minivsfs/";
            },},{id: "projects-dual-mpu-posture-corrector",
          title: 'Dual-MPU Posture Corrector',
          description: "Embedded posture-monitoring prototype using dual IMUs, calibration and motion-state logic, haptic feedback, and Wi-Fi telemetry.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/posture-corrector/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%61%73%66%69%61%7A%61%6D%61%6E%61%64%72%69%74%61@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/kitkiti", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tasfia-zaman-adrita", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
