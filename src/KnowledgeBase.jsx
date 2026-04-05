import { useState, useMemo } from "react";

/* Layout */
import TopBar    from "./components/layout/TopBar";
import Sidebar   from "./components/layout/Sidebar";
import PageHeader from "./components/layout/PageHeader";
import Footer    from "./components/layout/Footer";

/* UI */
import Card         from "./components/ui/Card";
import Modal        from "./components/ui/Modal";
import EmptyState   from "./components/ui/EmptyState";
import NotAvailable from "./components/ui/NotAvailable";

/* Data */
import { CARDS } from "./data/constants";

export default function KnowledgeBase() {
  /* ── State ──────────────────────────────────────────────────────────────── */
  const [cards,       setCards]       = useState(CARDS);
  const [showModal,   setShowModal]   = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage,  setActivePage]  = useState("Knowledge Base");
  const [search,      setSearch]      = useState("");
  const [page,        setPage]        = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  /* ── Handlers ───────────────────────────────────────────────────────────── */
  const handleCreate = (newCard) => {
    setCards((prev) => [{ id: Date.now(), ...newCard }, ...prev]);
    setShowModal(false);
    setPage(1);
  };

  const handleDelete = (id) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleNavChange = (label) => {
    setActivePage(label);
    setSidebarOpen(false);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  /* ── Derived data ───────────────────────────────────────────────────────── */
  const filteredCards = useMemo(
    () =>
      cards.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.description.toLowerCase().includes(search.toLowerCase())
      ),
    [cards, search]
  );

  const totalPages  = Math.max(1, Math.ceil(filteredCards.length / rowsPerPage));
  const currentPage = Math.min(page, totalPages);
  const pagedCards  = filteredCards.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const isKnowledgePage = activePage === "Knowledge Base";

  /* ── Render ─────────────────────────────────────────────────────────────── */
  return (
    <div className="flex flex-col h-screen font-sans bg-[#f5f6fb] overflow-hidden">
      <TopBar onMenuToggle={() => setSidebarOpen((v) => !v)} />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile overlay behind sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-[290] md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <Sidebar
          isOpen={sidebarOpen}
          activePage={activePage}
          onNavChange={handleNavChange}
        />

        {/* Main area */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          {isKnowledgePage ? (
            <>
              <PageHeader
                search={search}
                onSearch={handleSearch}
                onCreateNew={() => setShowModal(true)}
              />

              <main className="flex-1 overflow-y-auto px-6 pb-4 flex flex-col">
                <div className={`bg-white border border-gray-200 rounded-xl p-4 ${pagedCards.length === 0 ? "flex flex-col flex-1" : ""}`}>
                  {pagedCards.length === 0 ? (
                    <EmptyState search={search} onCreateNew={() => setShowModal(true)} />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pagedCards.map((card) => (
                        <Card
                          key={card.id}
                          {...card}
                          onDelete={() => handleDelete(card.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </main>

              <Footer
                total={filteredCards.length}
                page={currentPage}
                totalPages={totalPages}
                rowsPerPage={rowsPerPage}
                onPageChange={setPage}
                onRowsChange={(n) => { setRowsPerPage(n); setPage(1); }}
              />
            </>
          ) : (
            /* Any other sidebar page */
            <div className="flex flex-col flex-1 overflow-hidden">
              <NotAvailable
                pageName={activePage}
                onGoHome={() => setActivePage("Knowledge Base")}
              />
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)} onCreate={handleCreate} />
      )}
    </div>
  );
}
