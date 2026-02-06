const events = [];

let eventForm = document.getElementById("event_form");
let eventModal = document.getElementById("event_modal");
const bootstrapModal = bootstrap.Modal.getOrCreateInstance(eventModal);

// prevent page refreshing
document.getElementById('event_form').addEventListener('submit', function(event) { event.preventDefault(); });

var updatingEvent = null;

function onCreateEvent() {
	updatingEvent = null;
}

function updateLocationOptions(modality) {
	console.log("update location options");


	let eventLocation = document.getElementById("event_location");
	let eventRemoteUrl = document.getElementById("event_remote_url");

	if (modality === "in-person") {
		eventLocation.parentElement.style.display = "block";
		eventRemoteUrl.parentElement.style.display = "none";

		eventLocation.setAttribute("required", "");
		eventRemoteUrl.removeAttribute("required");

	} else if (modality === "remote") {
		eventLocation.parentElement.style.display = "none";
		eventRemoteUrl.parentElement.style.display = "block";

		eventRemoteUrl.setAttribute("required", "");
		eventLocation.removeAttribute("required");
	}
}

// on load update location options
updateLocationOptions(document.getElementById("event_modality").value);

function saveEvent() {
	if (!eventForm.checkValidity()) {
		console.log("not valid");
		return;
	}

	console.log("saving event...");

	const eventInfo = {
		name: document.getElementById("event_name").value,
		weekday: document.getElementById("event_weekday").value,
		time: document.getElementById("event_time").value,
		modality: document.getElementById("event_modality").value,
		location: document.getElementById("event_location").value,
		remote_url: document.getElementById("event_remote_url").value,
		attendees: document.getElementById("event_attendees").value,
		category: document.getElementById("event_category").value
	}

	let modality = document.getElementById("event_modality");
	// sanitize modality values
	if (modality.value != "in-person") eventInfo.location = null;
	if (modality.value != "remote") eventInfo.remote_url = null;

	console.log(eventInfo);
	console.log(events);

	if (updatingEvent == null) addEventToCalendarUI(eventInfo);
	else updateCalendarUI(updatingEvent, eventInfo);

	updatingEvent = null;
	console.log(updatingEvent);

	bootstrapModal.hide();
	eventForm.reset();
}

function closeEvent() {
	if (updatingEvent) eventForm.reset();
	updatingEvent = null;
}

function addEventToCalendarUI(eventInfo) {
	console.log("adding event to calendar...");

	let eventCard = createEventCard(eventInfo);

	let weekdayElement = document.getElementById(eventInfo.weekday);
	weekdayElement.appendChild(eventCard);
}

function createEventCard(eventInfo) {
	let eventElement = document.createElement('div');
	eventElement.classList = `event row border rounded m-1 py-1 ${eventInfo.category}`;
	eventElement.onclick = () => updateEvent(eventElement, eventInfo);
	let info = document.createElement("div");
	info.innerHTML = createEventInfoBody(eventInfo);
	eventElement.appendChild(info);

	return eventElement;
}

function createEventInfoBody(eventInfo) {
	return `<b>Event Name:</b><br>${eventInfo.name}<br><b>Time:</b><br>${eventInfo.time}<br><b>Modality:</b><br>${eventInfo.modality}<br>${eventInfo.location != null ? `<b>Location: </b><br>${eventInfo.location}` : `<b>URL:</b><br>${eventInfo.remote_url}`}<br><b>Attendees:</b><br>${eventInfo.attendees}`;
}

function updateEvent(eventElement, eventInfo) {
	bootstrapModal.show();

	document.getElementById("event_name").value = eventInfo.name;
	document.getElementById("event_weekday").value = eventInfo.weekday;
	document.getElementById("event_time").value = eventInfo.time;
	document.getElementById("event_modality").value = eventInfo.modality;
	document.getElementById("event_location").value = eventInfo.location;
	document.getElementById("event_remote_url").value = eventInfo.remote_url;
	document.getElementById("event_attendees").value = eventInfo.attendees;
	document.getElementById("event_category").value = eventInfo.category;


	updatingEvent = eventElement;
}

function updateCalendarUI(eventElement, eventInfo) {
	eventElement.classList = `event row border rounded m-1 py-1 ${eventInfo.category}`;
	eventElement.innerHTML = "";
	let info = document.createElement("div");
	info.innerHTML = createEventInfoBody(eventInfo);
	eventElement.appendChild(info);
}
