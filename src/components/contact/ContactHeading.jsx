function ContactHeading() {
  return (
    <section className="bg-[#F7F5EF] px-6 pb-10 pt-32 lg:px-10 lg:pb-12 lg:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#C6A15B]" />
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#173F35]">
            Contact
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-4 border-b border-[#173F35]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-4xl font-bold tracking-tight text-[#173F35] sm:text-5xl">
            Get in touch.
          </h1>

          <p className="max-w-md text-sm leading-7 text-[#252A27]/65">
            Find our contact details, office location or send us a message.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContactHeading;
