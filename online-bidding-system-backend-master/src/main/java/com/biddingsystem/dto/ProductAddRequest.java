package com.biddingsystem.dto;

import java.math.BigDecimal;

import org.springframework.beans.BeanUtils;
import org.springframework.web.multipart.MultipartFile;

import com.biddingsystem.entity.Product;

import lombok.Data;

@Data
public class ProductAddRequest {
	
	private int id;
	
	private String name;

	private String description;

	private BigDecimal price;

	private int quantity;

	private int categoryId;

	private int sellerId;
	
	private String endDate;

	private MultipartFile image1;

	private MultipartFile image2;

	private MultipartFile image3;
	
//	new 

private String vehicleType;

private String vehicleNumber;

private String rcNumber;

private String brand;

private String model;

private int manufactureYear;

private String fuelType;

private String engineNumber;

private String chassisNumber;

private double loadCapacity;

private int kilometersDriven;

private String ownershipType;
	

	public static Product toEntity(ProductAddRequest dto) {
		Product entity = new Product();
		BeanUtils.copyProperties(dto, entity, "image1", "image2", "image3", "categoryId", "sellerId");
		return entity;
	}

}
