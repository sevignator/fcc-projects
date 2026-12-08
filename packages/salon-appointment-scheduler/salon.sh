#! /bin/bash

PSQL="psql --username=freecodecamp --dbname=salon -t --no-align -c"

MAIN_MENU() {
    local SERVICES=$($PSQL "SELECT service_id, name FROM services")

    # Main menu header.
    if [[ -z "$1" ]]; then
        echo -e "\n~~~~~ MY SALON ~~~~~\n"
        echo -e "Welcome to My Salon, how can I help you?\n"
    else
        echo -e "\n$1"
    fi

    # Main menu services list.
    echo $SERVICES | sed 's/ /\n/g' | while IFS="|" read ID NAME; do
        echo -e "$ID) $NAME"
    done

    read SERVICE_ID_SELECTED
}

IS_VALID_OPTION() {
    if [[ -z "$1" ]]; then
        return 1
    fi

    local MATCH=$($PSQL "SELECT service_id FROM services WHERE service_id = $1")
    [[ -n $MATCH ]]
}

# Display the main menu upon running the script.
MAIN_MENU

# Prompt user for their selected service.
while ! IS_VALID_OPTION "$SERVICE_ID_SELECTED"; do
    MAIN_MENU "I could not find that service. What would you like today?"
done

# Get the service's name.
SERVICE_NAME=$($PSQL "SELECT name FROM services WHERE service_id = '$SERVICE_ID_SELECTED'")

# Prompt user for their phone number.
echo -e "\nWhat's your phone number?"
read CUSTOMER_PHONE

# If the phone number isn't in the database, prompt user for their name.
CUSTOMER=$($PSQL "SELECT name FROM customers WHERE phone = '$CUSTOMER_PHONE'")
if [[ -z $CUSTOMER ]]; then
    echo -e "\nI don't have a record for that phone number, what's your name?"
    read CUSTOMER_NAME
    CUSTOMER_INSERT=$($PSQL "INSERT INTO customers (phone, name) VALUES ('$CUSTOMER_PHONE', '$CUSTOMER_NAME')")
fi

# Get the customer's ID.
CUSTOMER_ID=$($PSQL "SELECT customer_id FROM customers WHERE phone = '$CUSTOMER_PHONE'")

# Get the customer's name.
CUSTOMER_NAME=$($PSQL "SELECT name FROM customers WHERE customer_id = $CUSTOMER_ID")

# Prompt user for a time.
echo -e "\nWhat time would you like your color, $CUSTOMER_NAME?"
read SERVICE_TIME

# Insert the user's appointment to the database.
APPOINTMENT_INSERT=$($PSQL "INSERT INTO appointments (customer_id, service_id, time) VALUES ($CUSTOMER_ID, $SERVICE_ID_SELECTED, '$SERVICE_TIME')")

echo -e "\nI have put you down for a $SERVICE_NAME at $SERVICE_TIME, $CUSTOMER_NAME."

