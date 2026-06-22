export const ResourceCalculatorNav = () => {
  return (
    <div className="container px-5 pt-5 ">
      <nav className="text-black flex justify-between items-center  text-base border-b border-b-[#DEE2E6] overflow-x-auto ">
        <ul class="flex gap-6  cursor-pointer task_builder">
          <li className="active px- md:px-6 py-4">Direct Resource</li>
          <li className="px-2 md:px-6 py-4">Transact Volume</li>
          <li className="px-21 md:px-6 py-4">Resource Involve</li>
          <li className="px-2 md:px-6 py-4">Resource Need</li>
          <li className="px-2 md:px-6 py-4">Activity-based</li>
        </ul>
      </nav>
    </div>
  );
};
