#! /bin/bash

if [[ $1 == "test" ]]
then
  PSQL="psql --username=postgres --dbname=worldcuptest -t --no-align -c"
else
  PSQL="psql --username=freecodecamp --dbname=worldcup -t --no-align -c"
fi

# TRUNCATE TABLE games, teams RESTART IDENTITY CASCADE;

# Do not change code above this line. Use the PSQL variable above to query your database.

tail -n +2 games.csv | while IFS="," read YEAR ROUND WINNER OPPONENT WINNER_GOALS OPPONENT_GOALS; do
  # Add winner and opponent teams to the `teams` table.
  WINNER_INSERT="$($PSQL "INSERT INTO teams (name) VALUES ('$WINNER') ON CONFLICT DO NOTHING")"
  OPPONENT_INSERT="$($PSQL "INSERT INTO teams (name) VALUES ('$OPPONENT') ON CONFLICT DO NOTHING")"

  # Get the winner and opponent teams' ID.
  WINNER_ID="$($PSQL "SELECT team_id FROM teams WHERE name = '$WINNER'")"
  OPPONENT_ID="$($PSQL "SELECT team_id FROM teams WHERE name = '$OPPONENT'")"

  # Add games to the `games` table.
  GAME_INSERT="$($PSQL "INSERT INTO games (year, round, winner_id, opponent_id, winner_goals, opponent_goals) VALUES ($YEAR, '$ROUND', $WINNER_ID, $OPPONENT_ID, $WINNER_GOALS, $OPPONENT_GOALS)")"
done

