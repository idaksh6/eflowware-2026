import { Link } from "react-router-dom";
import { Droppable, Draggable } from "react-beautiful-dnd";
export const Modal = ({
  onClose,
  motionGroups,
  expandedGroupId,
  fetchMotionDetails,
  motionDetails,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Modal content */}
      <div className="bg-[#F8F9FA]  shadow-lg w-96 h-full p-6 overflow-y-auto transition-all duration-300 ease-in-out z-50 relative">
        {/* Close icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="text-2xl font-bold text-[#0C7BA8] mb-4">
          <Link to="/motion-timer">Motion Library</Link>
        </div>
        <div className="space-y-4">
          {motionGroups.map((group) => (
            <div key={group.id}>
              <button
                className={`w-full text-left py-2 px-4 rounded-lg flex justify-between items-center transition-all duration-200 ease-in-out ${
                  expandedGroupId === group.id
                    ? "bg-[#0C7BA8] text-white"
                    : "bg-white text-[#0C7BA8] border border-[#0C7BA8]"
                }`}
                onClick={() => fetchMotionDetails(group.id)}
              >
                <strong>{group.name}</strong>
                <span>
                  {expandedGroupId === group.id ? "▼" : "▶"}{" "}
                  {/* Arrow indication */}
                </span>
              </button>
              {expandedGroupId === group.id && motionDetails.length > 0 && (
                <Droppable droppableId="motion-details">
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="space-y-2 mt-4 mb-4 px-4 py-2 bg-gray-100 rounded-lg border border-gray-300"
                    >
                      {motionDetails.map((detail, index) => (
                        <Draggable
                          key={detail.id}
                          draggableId={detail.id.toString()}
                          index={index}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="py-2 px-3 bg-orange rounded-lg shadow-sm flex items-center justify-between mb-2"
                            >
                              <span className="text-gray-800 text-sm">
                                {detail.title}
                              </span>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-[#0C7BA8] text-white py-2 px-4 rounded-lg hover:bg-[#085D7A] transition-all duration-200 ease-in-out"
        >
          Close
        </button>
      </div>
    </div>
  );
};
