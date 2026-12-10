SELECT brand,model,condition,price,sold FROM cars 
    WHERE sold IS FALSE
    AND condition !=5
    ORDER BY condition DESC, price ; 