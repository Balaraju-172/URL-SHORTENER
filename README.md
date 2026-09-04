- list all databses in postgre sql `\l`
- check current database `SELECT current_database();` or `\conninfo`
- move to another database `\c urlshortener` or `\connect urlshortener`
- list all tables `\dt`
- table structure `\d urls`
- To run .sql file : `PS C:\Users\balar> & "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d url_shortener -f "G:\PROJECTS\URL-SHORTENER\backend\database\urls.sql"`

302-temporary redirect
301 - permenant redirect
409 - conflict 
