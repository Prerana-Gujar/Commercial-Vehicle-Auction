package com.biddingsystem.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.biddingsystem.entity.Category;
import com.biddingsystem.entity.Product;
import com.biddingsystem.entity.User;

@Repository
public interface ProductDao extends JpaRepository<Product, Integer> {

	List<Product> findByStatusIn(List<String> status);

	List<Product> findBySellerAndStatusIn(User seller, List<String> status);

	List<Product> findBySellerAndCategoryAndAndStatusIn(User seller, Category category, List<String> status);

	List<Product> findByCategoryAndStatusIn(Category category, List<String> status);

	Long countByStatusIn(List<String> status);

	Long countByStatusInAndSeller(List<String> status, User seller);

	List<Product> findByNameContainingIgnoreCaseAndStatusIn(String productName, List<String> status);

	List<Product> findByNameContainingIgnoreCaseAndSellerAndStatusIn(String productName, User seller, List<String> status);

	List<Product> findByStatusInAndEndDateBetween(List<String> status, String startTime, String endTime);
	//new
	
	List<Product> findByVehicleNumberAndStatusIn(String vehicleNumber, List<String> status);

	// Search by RC number
	Optional<Product> findByRcNumber(String rcNumber);

	// Search by brand
	List<Product> findByBrandAndStatusIn(String brand, List<String> status);

	// Search by brand and seller
	List<Product> findByBrandAndSellerAndStatusIn(String brand, User seller, List<String> status);

	
}
