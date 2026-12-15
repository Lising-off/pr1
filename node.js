const hasDocument = typeof document !== "undefined";
const hasWindow = typeof window !== "undefined";

{
  const currentHref = hasWindow && window.location ? window.location.href : "n/a";
  const pathname = hasWindow && window.location ? window.location.pathname : "";
  const fileName = pathname ? pathname.split("/").filter(Boolean).pop() || "(root)" : "n/a";
  const lang = typeof navigator !== "undefined" ? navigator.language : "n/a";
  const innerWidth = hasWindow ? window.innerWidth : "n/a";
  const innerHeight = hasWindow ? window.innerHeight : "n/a";
  const isOnline = typeof navigator !== "undefined" ? navigator.onLine : "n/a";

  console.log("1.1.A1:", {
    href: currentHref,
    fileName,
    language: lang,
    innerWidth,
    innerHeight,
    onLine: isOnline,
  });

  const rawName = typeof prompt === "function" ? prompt("Как вас зовут?") : null;
  const userName = rawName === null || rawName.trim() === "" ? "Аноним" : rawName.trim();
  console.log("1.1.A2:", userName);

  if (hasWindow && window.location) {
    setTimeout(() => {
      window.location.hash = "#my";
      console.log("1.1.A3: перешли к #my");

      setTimeout(() => {
        window.location.hash = "#catalog";
        console.log("1.1.A3: вернулись к #catalog");
      }, 3000);
    }, 3000);
  }

  let seconds = 0;
  const timerId = setInterval(() => {
    seconds += 1;
    console.log(`Вы на странице ${seconds} с`);
    if (seconds >= 10) {
      clearInterval(timerId);
    }
  }, 1000);
}

{
  if (hasDocument) {
    const nav = document.querySelector("nav");
    if (nav) {
      console.log("1.2.A1 nav:", {
        childNodesCount: nav.childNodes.length,
        childrenCount: nav.children.length,
      });
    } else {
      console.log("1.2.A1: элемент <nav> не найден");
    }

    const targets = [
      ["#my-list", document.getElementById("my-list")],
      ["#my", document.getElementById("my")],
      ["main", document.querySelector("main")],
    ];

    for (const [label, el] of targets) {
      if (el) {
        console.log(`1.2.A2 ${label}:`, {
          childNodes: el.childNodes.length,
          children: el.children.length,
        });
      } else {
        console.log(`1.2.A2 ${label}: элемент не найден`);
      }
    }

    const myList = document.getElementById("my-list");
    if (myList) {
      console.log("1.2.A3 #my-list:", {
        firstChildNodeType: myList.firstChild ? myList.firstChild.nodeType : null,
        lastChildNodeType: myList.lastChild ? myList.lastChild.nodeType : null,
      });
    }
  }

  function countNodes(node) {
    const counts = {};
    if (!node) return counts;

    function walk(current) {
      const type = current.nodeType;
      counts[type] = (counts[type] || 0) + 1;
      if (current.childNodes && current.childNodes.length > 0) {
        for (let i = 0; i < current.childNodes.length; i += 1) {
          walk(current.childNodes[i]);
        }
      }
    }

    walk(node);
    return counts;
  }

  const sampleRoot = hasDocument
    ? document.body
    : {
        nodeType: 1,
        childNodes: [
          { nodeType: 3, childNodes: [] },
          { nodeType: 1, childNodes: [{ nodeType: 3, childNodes: [] }] },
        ],
      };
  console.log("1.2.B countNodes:", countNodes(sampleRoot));
}

{
  const table = hasDocument ? document.getElementById("books") : null;

  if (table) {
    const tbody = table.tBodies && table.tBodies[0] ? table.tBodies[0] : null;

    const headerCells = table.tHead && table.tHead.rows[0] ? table.tHead.rows[0].cells : [];
    const columnNames = Array.from(headerCells).map((th) => th.textContent.trim());
    console.log("1.3.A1 колонки:", columnNames);

    const thirdRow = tbody && tbody.rows[2] ? tbody.rows[2] : null;
    const thirdAuthor = thirdRow && thirdRow.cells[1] ? thirdRow.cells[1].textContent.trim() : null;
    console.log("1.3.A2 автор 3-й книги:", thirdAuthor);

    if (tbody) {
      for (const row of tbody.rows) {
        const title = row.cells[0] ? row.cells[0].textContent.trim() : "";
        const year = row.cells[2] ? row.cells[2].textContent.trim() : "";
        console.log(`1.3.A3: ${title} — ${year}`);
      }
    }

    const lastRow = tbody ? tbody.lastElementChild : null;
    const lastTitle = lastRow && lastRow.firstElementChild
      ? lastRow.firstElementChild.textContent.trim()
      : null;
    console.log("1.3.A4 название последней книги:", lastTitle);

    let currentRow = tbody ? tbody.firstElementChild : null;
    while (currentRow) {
      console.log("1.3.A5 data-id:", currentRow.dataset.id);
      currentRow = currentRow.nextElementSibling;
    }

    if (tbody && tbody.rows.length > 0) {
      let minRow = null;
      let minYear = Infinity;

      for (const row of tbody.rows) {
        const yearText = row.cells[2] ? row.cells[2].textContent.trim() : "";
        const yearNum = Number(yearText);
        if (!Number.isNaN(yearNum) && yearNum < minYear) {
          minYear = yearNum;
          minRow = row;
        }
      }

      if (minRow) {
        const minTitle = minRow.cells[0] ? minRow.cells[0].textContent.trim() : "";
        console.log(`1.3.B минимальный год: ${minTitle} (${minYear})`);
      }
    }
  } else {
    console.log("1.3: таблица #books не найдена");
  }
}

{
  if (hasDocument) {
    const allTitles = Array.from(document.querySelectorAll("#books tbody tr.book td:first-child")).map(
      (td) => td.textContent.trim()
    );

    const availableCount = document.querySelectorAll(
      '#books tbody tr.book[data-available="true"], #books tbody tr.book.available'
    ).length;

    const loanedTitles = Array.from(
      document.querySelectorAll('#books tbody tr.book[data-available="false"] td:first-child, #books tbody tr.book.loaned td:first-child')
    ).map((td) => td.textContent.trim());

    const sciFiBooks = Array.from(
      document.querySelectorAll('#books tbody tr.book[data-genre="Фантастика"]')
    );

    const bulgakovBooks = Array.from(document.querySelectorAll("#books tbody tr.book")).filter((tr) =>
      tr.textContent.toLowerCase().includes("булгаков")
    );

    const lastTableRow = document.querySelector("#books tbody tr:last-child");

    const evenRows = Array.from(document.querySelectorAll("#books tbody tr:nth-child(even)"));

    const sortableHeaders = Array.from(document.querySelectorAll("#books th[data-sort]"));

    const anchorLinks = Array.from(document.querySelectorAll('a[href^="#"]'));

    const requiredFields = Array.from(document.querySelectorAll("#add-form [required]"));

    console.log("1.4.A:", {
      allTitles,
      availableCount,
      loanedTitles,
      sciFiCount: sciFiBooks.length,
      bulgakovCount: bulgakovBooks.length,
      hasLastTableRow: Boolean(lastTableRow),
      evenRowsCount: evenRows.length,
      sortableHeadersCount: sortableHeaders.length,
      anchorLinksCount: anchorLinks.length,
      requiredFieldsCount: requiredFields.length,
    });

    function titlesByGenre(genre) {
      return Array.from(document.querySelectorAll("#books tbody tr.book"))
        .filter((row) => (row.dataset.genre || "").toLowerCase() === String(genre).toLowerCase())
        .map((row) => (row.cells && row.cells[0] ? row.cells[0].textContent.trim() : row.textContent.trim()));
    }

    console.log("1.4.B Фантастика:", titlesByGenre("Фантастика"));
    console.log("1.4.B Классика:", titlesByGenre("Классика"));
    console.log("1.4.B Детектив:", titlesByGenre("Детектив"));
  }
}

{
  if (hasDocument) {
    const booksCollection = document.getElementsByClassName("book");
    const tbody = document.querySelector("#books tbody");
    if (tbody) {
      tbody.innerHTML = "";
    }
    console.log("1.5.A .book length после очистки:", booksCollection.length);
  }
}