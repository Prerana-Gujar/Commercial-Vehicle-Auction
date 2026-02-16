package com.biddingsystem.entity;

//import java.math.BigDecimal;
//
//import jakarta.persistence.CascadeType;
//import jakarta.persistence.Entity;
//import jakarta.persistence.GeneratedValue;
//import jakarta.persistence.GenerationType;
//import jakarta.persistence.Id;
//import jakarta.persistence.JoinColumn;
//import jakarta.persistence.ManyToOne;
//import lombok.Data;
//
//@Data
//@Entity
//public class Product {
//
//	@Id
//	@GeneratedValue(strategy = GenerationType.IDENTITY)
//	private int id;
//
//	private String name;
//
//	private String description;
//
//	private BigDecimal price;
//
//	@ManyToOne(cascade = CascadeType.ALL)
//	@JoinColumn(name = "category_id")
//	private Category category;
//
//	private int quantity;
//
//	private String status;
//
//	private String endDate;
//
//	@ManyToOne
//	@JoinColumn(name = "seller_user_id")
//	private User seller;
//	
//	@ManyToOne
//	@JoinColumn(name = "buyer_user_id")
//	private User buyer;
//
//	private String image1;
//
//	private String image2;
//
//	private String image3;
//
//}


import java.math.BigDecimal;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Data
@Entity
public class Product {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	// ❌ GENERIC PRODUCT FIELDS (COMMENTED – NOT REMOVED)
	 private String name;
	 private String description;
	private BigDecimal price;
	private int quantity;

	// ✅ COMMERCIAL VEHICLE DETAILS
	private String vehicleType;        // Truck, Bus, Tempo
	private String vehicleNumber;      // MH12AB1234
	private String rcNumber;

	private String brand;
	private String model;

	private int manufactureYear;
	private String fuelType;

	private String engineNumber;
	private String chassisNumber;

	private double loadCapacity;       // tons
	private int kilometersDriven;

	private String ownershipType;      // First / Second owner

	     

	@ManyToOne(cascade = CascadeType.ALL)
	@JoinColumn(name = "category_id")
	private Category category;

	private String status;

	private String endDate;

	@ManyToOne
	@JoinColumn(name = "seller_user_id")
	private User seller;
	
	@ManyToOne
	@JoinColumn(name = "buyer_user_id")
	private User buyer;

	private String image1;
	private String image2;
	private String image3;
}

