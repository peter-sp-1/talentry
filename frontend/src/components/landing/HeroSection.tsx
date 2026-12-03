
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Users,
  CheckCircle2,
} from "lucide-react";

import Button from "../ui/Button";
import Container from "../layout/Container";
import OpportunitySearch from "./OpportunitySearch";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pb-20 pt-20 sm:pt-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-cyan/10 blur-3xl" />

      <Container>
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          {/* Hero content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green/5 px-4 py-2 text-sm font-semibold text-brand-green">
              <CheckCircle2 size={16} />
              Opportunities without boundaries
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Your next{" "}
              <span className="bg-gradient-to-r from-brand-cyan to-brand-green bg-clip-text text-transparent">
                opportunity
              </span>{" "}
              starts here.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              Find meaningful jobs, showcase your skills,
              discover freelance projects, and connect with
              talented people. Everything you need to move
              your career forward, in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button>
                Get Started Free
                <ArrowRight size={18} />
              </Button>

              <Button
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("opportunity-search")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Opportunities
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-secondary">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand-green" />
                No job seeker subscription
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand-green" />
                Free job posting
              </span>
            </div>
          </div>

          {/* Visual illustration */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-brand-cyan/20 to-brand-green/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-brand-navy/10 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">
                    Your professional journey
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-brand-navy">
                    Discover what's possible
                  </h2>
                </div>

                <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green">
                  <BriefcaseBusiness size={25} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl bg-background p-4">
                  <div className="rounded-xl bg-brand-cyan/15 p-3 text-brand-navy">
                    <Users size={24} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-brand-navy">
                      Find the right people
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      Connect with talented professionals
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-background p-4">
                  <div className="rounded-xl bg-brand-green/10 p-3 text-brand-green">
                    <Code2 size={24} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-brand-navy">
                      Showcase your skills
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      Turn your expertise into opportunities
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-brand-navy p-5 text-white">
                  <p className="text-sm text-white/70">
                    Your next chapter begins with one step.
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    Make your talent count.
                  </p>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-brand-cyan to-brand-green" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Opportunity search */}
        <div id="opportunity-search" className="relative mt-20 scroll-mt-28">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-brand-navy">
              What opportunity are you looking for?
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              Start exploring opportunities that match your goals.
            </p>
          </div>

          <OpportunitySearch />
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
