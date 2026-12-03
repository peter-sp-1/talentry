
import { useState } from "react";
import {  MapPin, Search } from "lucide-react";
import Button from "../ui/Button";

type OpportunityType = "jobs" | "freelance";

function OpportunitySearch() {
  const [activeType, setActiveType] =
    useState<OpportunityType>("jobs");

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Temporary: we'll connect this to our search API later.
    console.log({
      type: activeType,
      keyword,
      location,
    });
  }

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-border bg-white p-4 shadow-xl shadow-brand-navy/5 sm:p-6">
      <div className="mb-5 flex gap-3">
        <button
          type="button"
          onClick={() => setActiveType("jobs")}
          className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
            activeType === "jobs"
              ? "bg-brand-navy text-white"
              : "bg-background text-text-secondary hover:text-brand-navy"
          }`}
        >
          Find Jobs
        </button>

        <button
          type="button"
          onClick={() => setActiveType("freelance")}
          className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
            activeType === "freelance"
              ? "bg-brand-navy text-white"
              : "bg-background text-text-secondary hover:text-brand-navy"
          }`}
        >
          Find Freelance Projects
        </button>
      </div>

      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_1fr_auto]"
      >
        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-border px-4 py-3 focus-within:border-brand-green">
          <Search size={19} className="shrink-0 text-text-secondary" />

          <input
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder={
              activeType === "jobs"
                ? "Job title or skill"
                : "Project or skill"
            }
            className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-text-secondary"
          />
        </label>

        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-border px-4 py-3 focus-within:border-brand-green">
          <MapPin size={19} className="shrink-0 text-text-secondary" />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Location or Remote"
            className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-text-secondary"
          />
        </label>

        <Button type="submit" className="w-full md:w-auto">
          Search
        </Button>
      </form>
    </div>
  );
}

export default OpportunitySearch;
