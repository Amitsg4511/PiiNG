CREATE TABLE "users" (
	"userid" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_userid_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"username" varchar(51) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(254) NOT NULL UNIQUE,
	"hashedpassword" varchar(255) NOT NULL
);
