export interface Suggestion {
id : number,
title : string,
description : string,
category : string,
date : Date,
status : string,
likes?: number,       // nouveau champ pour compter les likes
isFavorite?: boolean; 
}
