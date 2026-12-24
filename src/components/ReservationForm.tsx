
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [dateError, setDateError] = useState("");

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedDate = String(formData.get("date") || "");

    if (!selectedDate) {
      setDateError("Please choose a reservation date.");
      return;
    }

    // Use UTC to avoid timezone-related date shifts.
    const [year, month, day] = selectedDate.split("-").map(Number);
    const bookingDate = new Date(Date.UTC(year, month - 1, day));

    if (bookingDate.getUTCDay() === 1) {
      setDateError(
        "We're closed on Mondays. Please choose another date."
      );
      return;
    }

    setDateError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-[#c47c50]/40 bg-[#211e19] p-8 sm:p-10">
        <CheckCircle2 className="mb-5 text-[#c47c50]" size={34} />

        <div className="eyebrow">Enquiry received</div>

        <h3 className="font-editorial mt-5 text-3xl">
          Thank you for your interest.
        </h3>

        <p className="mt-5 text-sm leading-7 text-[#a49b8d]">
          Your reservation enquiry has been demonstrated successfully.
          This is a portfolio concept, so no booking has actually been
          sent or confirmed.
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setDateError("");
          }}
          className="mt-8 border-b border-[#c47c50] pb-2 text-xs uppercase tracking-[.15em] text-[#d49468]"
        >
          Make another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="border border-white/10 bg-[#211e19] p-7 sm:p-10">
      <div className="eyebrow mb-7">Request a table</div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reservation-name" className="form-label">
              Full name
            </label>
            <input
              id="reservation-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              maxLength={100}
              className="form-input"
            />
          </div>

          <div>
            <label htmlFor="reservation-email" className="form-label">
              Email address
            </label>
            <input
              id="reservation-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              maxLength={254}
              className="form-input"
            />
          </div>
        </div>

        <div>
          <label htmlFor="reservation-phone" className="form-label">
            Phone number
          </label>
          <input
            id="reservation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 0000 000000"
            required
            maxLength={30}
            className="form-input"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reservation-date" className="form-label">
              Preferred date
            </label>

            <input
              id="reservation-date"
              name="date"
              type="date"
              min={minDate}
              required
              onChange={() => setDateError("")}
              className="form-input"
            />

            {dateError && (
              <p
                role="alert"
                className="mt-2 text-xs text-red-400"
              >
                {dateError}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reservation-time" className="form-label">
              Preferred time
            </label>

            <select
              id="reservation-time"
              name="time"
              required
              defaultValue=""
              className="form-input"
            >
              <option value="" disabled>Select a time</option>
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="17:00">17:00</option>
              <option value="18:00">18:00</option>
              <option value="19:00">19:00</option>
              <option value="20:00">20:00</option>
              <option value="21:00">21:00</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="reservation-guests" className="form-label">
            Number of guests
          </label>

          <select
            id="reservation-guests"
            name="guests"
            required
            defaultValue="2"
            className="form-input"
          >
            {Array.from({ length: 10 }, (_, index) => index + 1).map(
              (number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? "guest" : "guests"}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="reservation-notes" className="form-label">
            Special requests
            <span className="ml-2 normal-case tracking-normal text-[#80776b]">
              (optional)
            </span>
          </label>

          <textarea
            id="reservation-notes"
            name="notes"
            rows={3}
            maxLength={1000}
            placeholder="Dietary requirements, celebrations or other requests..."
            className="form-input resize-y"
          />
        </div>

        <button type="submit" className="copper-button mt-4 w-full">
          Submit reservation enquiry
          <ArrowUpRight size={15} />
        </button>

        <p className="text-center text-[9px] leading-5 text-[#80776b]">
          DEMONSTRATION ONLY · NO BOOKING WILL BE SENT OR CONFIRMED
        </p>
      </form>
    </div>
  );
}
